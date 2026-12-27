import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot field for spam protection
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  };

  const validateClient = () => {
    const errors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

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
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const errors = validateClient();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before sending.",
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.fields) setFieldErrors(data.fields);
        setStatus({
          type: "error",
          message:
            data.error ||
            "Unable to send your message right now. Please try again or email directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Your message was sent successfully. Thank you for reaching out!",
      });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      setFieldErrors({});
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please try again or use the direct email link.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = [
      `To: ${PROFILE.email}`,
      `Subject: ${form.subject || "Portfolio Inquiry"}`,
      "",
      form.message || `Hello ${PROFILE.shortName},`,
      "",
      `— ${form.name || "Your Name"} (${form.email || "your@email.com"})`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div>
            <p className="eyebrow">05 — CORRESPONDENCE</p>
            <h2 className="section-heading">Write me a letter.</h2>
            <p className="contact-intro">
              Have a project in mind, an internship opportunity, or a question
              about my work or Athena Nexus? I’d love to hear from you.
            </p>

            <a
              href={`mailto:${PROFILE.email}`}
              className="contact-email-row"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="1" />
                <path d="m22 7-10 6L2 7" />
              </svg>
              <span>{PROFILE.email}</span>
            </a>

            <div className="contact-socials">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={PROFILE.x} target="_blank" rel="noreferrer">
                X ↗
              </a>
            </div>
          </div>

          <form className="stationery-card" onSubmit={handleSubmit} noValidate>
            <div className="stationery-header">
              <span className="eyebrow">A NOTE TO {PROFILE.name.toUpperCase()}</span>
              <img src="/butterfly.svg" alt="" aria-hidden="true" />
            </div>

            <div className="honeypot-field" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <div className="form-row-two">
              <div className="field-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  maxLength={100}
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  required
                />
                {fieldErrors.name && (
                  <span className="field-error">{fieldErrors.name}</span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  maxLength={160}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  required
                />
                {fieldErrors.email && (
                  <span className="field-error">{fieldErrors.email}</span>
                )}
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                maxLength={160}
                value={form.subject}
                onChange={handleChange}
                placeholder="What’s on your mind?"
                aria-invalid={Boolean(fieldErrors.subject)}
              />
              {fieldErrors.subject && (
                <span className="field-error">{fieldErrors.subject}</span>
              )}
            </div>

            <div className="field-group">
              <div className="field-label-row">
                <label htmlFor="contact-message">Message</label>
                <span className="char-count">{form.message.length}/3000</span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                maxLength={3000}
                value={form.message}
                onChange={handleChange}
                placeholder={`Dear ${PROFILE.shortName}…`}
                aria-invalid={Boolean(fieldErrors.message)}
                required
              />
              {fieldErrors.message && (
                <span className="field-error">{fieldErrors.message}</span>
              )}
            </div>

            {status.type !== "idle" && (
              <div
                className={`form-feedback ${status.type}`}
                role={status.type === "error" ? "alert" : "status"}
              >
                {status.message}
              </div>
            )}

            <div className="form-submit-row">
              <button
                type="submit"
                className="btn-accent"
                disabled={submitting}
              >
                <span>{submitting ? "Sending…" : "Send message"}</span>
                <span aria-hidden="true">{submitting ? "…" : "→"}</span>
              </button>

              <button
                type="button"
                className="copy-draft-btn"
                onClick={handleCopyDraft}
              >
                {copied ? "Draft copied ✓" : "Copy email draft"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
