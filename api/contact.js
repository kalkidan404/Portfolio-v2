import process from "node:process";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.trim()) {
    return fwd.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQUESTS;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function validatePayload(body) {
  const errors = {};
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const honeypot = typeof body?.website === "string" ? body.website.trim() : "";

  if (!name || name.length < 2 || name.length > 100) {
    errors.name = "Please enter your name (2–100 characters).";
  }
  if (!email || email.length > 160 || !EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length > 160) {
    errors.subject = "Subject must be 160 characters or fewer.";
  }
  if (!message || message.length < 10 || message.length > 3000) {
    errors.message = "Please enter a message between 10 and 3000 characters.";
  }

  return {
    isSpam: honeypot.length > 0,
    errors,
    data: {
      name,
      email,
      subject: subject || `Portfolio message from ${name}`,
      message,
    },
  };
}

export async function processContactRequest(body, ip = "unknown") {
  if (isRateLimited(ip)) {
    return {
      status: 429,
      payload: { error: "Too many messages sent recently. Please try again in a few minutes." },
    };
  }

  const { isSpam, errors, data } = validatePayload(body);

  // Silently accept honeypot submissions without sending email
  if (isSpam) {
    return {
      status: 200,
      payload: { ok: true, message: "Thank you for your message." },
    };
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: 400,
      payload: { error: "Please check the highlighted fields.", fields: errors },
    };
  }

  const apiKey = process.env.BREVO_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "kalrokal000@gmail.com";
  const senderEmail = process.env.BREVO_SENDER_EMAIL || toEmail;
  const senderName = process.env.BREVO_SENDER_NAME || "Portfolio Contact";

  if (!apiKey) {
    return {
      status: 503,
      payload: {
        error: "Email service is not configured yet. Please use the direct email link or copy your draft.",
      },
    };
  }

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; color: #202e2c; line-height: 1.6;">
      <h2 style="margin-bottom: 12px;">New Portfolio Message</h2>
      <p><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <hr style="border: none; border-top: 1px solid #d6cfc4; margin: 16px 0;" />
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `;

  const textContent = [
    "New Portfolio Message",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    "",
    data.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "content-type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: toEmail, name: "Kalkidan Shewit" }],
        replyTo: { email: data.email, name: data.name },
        subject: data.subject,
        htmlContent,
        textContent,
      }),
    });

    if (!response.ok) {
      return {
        status: 502,
        payload: {
          error: "Unable to send your message right now. Please try again or email directly.",
        },
      };
    }

    const result = await response.json().catch(() => ({}));
    return {
      status: 200,
      payload: {
        ok: true,
        message: "Your message was sent successfully. Thank you for reaching out!",
        messageId: result.messageId || null,
      },
    };
  } catch {
    return {
      status: 502,
      payload: {
        error: "Network error while sending your message. Please try again shortly.",
      },
    };
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid request payload." });
    }
  }

  const ip = getClientIp(req);
  const { status, payload } = await processContactRequest(body, ip);
  return res.status(status).json(payload);
}
