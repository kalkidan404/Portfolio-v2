import { getLinkedInStatus, retrieveChunks, tokenize } from "./retriever.js";

function isDetailedRequest(q) {
  return (
    q.includes("detail") ||
    q.includes("everything") ||
    q.includes("comprehensive") ||
    q.includes("full ") ||
    q.includes("all about")
  );
}

function detectIntent(query) {
  const q = query.toLowerCase().trim();
  const tokens = tokenize(q);

  if (q.includes("linkedin") || q.includes("written about") || q.includes("posts") || q.includes("shared about")) {
    return "linkedin";
  }
  if (q.includes("weakness") || q.includes("improve") || q.includes("development area") || q.includes("working on")) {
    return "development_areas";
  }
  if (q.includes("strength") || q.includes("strong at") || q.includes("good at")) {
    return "strengths";
  }
  if (
    q.includes("learning style") ||
    q.includes("working style") ||
    q.includes("approach learning") ||
    q.includes("how does she learn")
  ) {
    return "learning_style";
  }
  if (q.includes("interest") || q.includes("drawn to") || q.includes("ambition") || q.includes("direction")) {
    return "interests";
  }
  if (
    q.includes("studying") ||
    q.includes("study") ||
    q.includes("education") ||
    q.includes("degree") ||
    q.includes("university") ||
    q.includes("major")
  ) {
    return "education";
  }
  if (q.includes("athena") || q.includes("community") || q.includes("co-founder")) {
    return "community";
  }
  if (q.includes("cv") || q.includes("resume")) {
    return "cv";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("reach")) {
    return "contact";
  }
  if (
    q.includes("who is kalkidan") ||
    q.includes("kind of developer") ||
    q === "background" ||
    q.includes("about kalkidan")
  ) {
    return "identity";
  }
  if (
    q.includes("skill") ||
    q.includes("tech stack") ||
    q.includes("languages") ||
    q.includes("frameworks") ||
    tokens[0] === "skills"
  ) {
    return "skills";
  }
  if (
    q.includes("project") ||
    q.includes("tera") ||
    q.includes("hobby") ||
    q.includes("campus business") ||
    q.includes("makingvillage") ||
    q.includes("kindred") ||
    q.includes("treehouse") ||
    q.includes("machine learning experience") ||
    q.includes("ml experience")
  ) {
    return "projects";
  }
  return "general";
}

function formatSources(chunks) {
  const seen = new Set();
  const sources = [];
  for (const c of chunks) {
    const key = `${c.source}|${c.url || ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    sources.push({
      label: c.source,
      url: c.url || null,
      epistemicStatus: c.epistemicStatus,
    });
  }
  return sources.slice(0, 2);
}

export function generateAssistantResponse(query) {
  const trimmed = String(query || "").trim();
  if (!trimmed) {
    return {
      reply: "Ask about Kalkidan’s background, education, projects, skills, learning style, strengths, or Athena Nexus.",
      sources: [],
    };
  }

  const q = trimmed.toLowerCase();
  const detailed = isDetailedRequest(q);
  const intent = detectIntent(trimmed);
  const linkedInStatus = getLinkedInStatus();

  if (intent === "cv") {
    return {
      reply: "You can download Kalkidan’s one-page, ATS-friendly CV from the Hero section using the Download CV button.",
      sources: [{ label: "Hero — Download CV", url: "/Kalkidan_Shewit_CV.pdf", epistemicStatus: "verified" }],
    };
  }

  if (intent === "contact") {
    return {
      reply: "You can reach Kalkidan at kalrokal000@gmail.com, or use the Correspondence form below to open a pre-filled email or copy a draft.",
      sources: [{ label: "Approved Contact Details", url: "#contact", epistemicStatus: "verified" }],
    };
  }

  if (intent === "identity") {
    const chunks = retrieveChunks("information systems software development ai", {
      allowedCategories: ["profile"],
      topK: 1,
      minScore: 1,
    });
    const prof = chunks[0]?.data;
    const reply = detailed
      ? prof.introduction
      : "Kalkidan Shewit is an Information Systems student interested in software development and AI/ML. She enjoys learning through practical implementation and building technology that addresses real-world problems.";
    return { reply, sources: formatSources(chunks) };
  }

  if (intent === "education") {
    const chunks = retrieveChunks("information systems university degree", {
      allowedCategories: ["education"],
      topK: 1,
      minScore: 1,
    });
    const edu = chunks[0]?.data;
    return {
      reply: `Kalkidan is a ${edu.year.toLowerCase()} pursuing a ${edu.degree}. Her academic focus includes ${edu.focusAreas.join(", ")}.`,
      sources: formatSources(chunks),
    };
  }

  if (intent === "interests") {
    const chunks = retrieveChunks("interests software ai machine learning", {
      allowedCategories: ["interests"],
      topK: 1,
      minScore: 1,
    });
    return {
      reply: "Kalkidan is interested in software engineering, full-stack development, AI and machine learning, and data science. She is also drawn to human-centered and accessible technology, entrepreneurship, and women in technology.",
      sources: formatSources(chunks),
    };
  }

  if (intent === "community") {
    const chunks = retrieveChunks("athena nexus women community", {
      allowedCategories: ["community"],
      topK: 1,
      minScore: 1,
    });
    const c = chunks[0]?.data;
    return {
      reply: `Kalkidan is Co-founder of ${c.organization}. ${c.description}`,
      sources: formatSources(chunks),
    };
  }

  if (intent === "learning_style") {
    const chunks = retrieveChunks("learning style principle reasoning", {
      allowedCategories: ["learning_style"],
      topK: 1,
      minScore: 1,
    });
    const ls = chunks[0]?.data;
    const reply = detailed
      ? `Kalkidan’s learning principle is: ${ls.principle}. She prefers understanding concepts deeply, documentation-first development, direct feedback, and reasoning behind technical decisions.`
      : "She prefers understanding concepts deeply and applying them through practical projects. She values structured learning, direct feedback, and understanding the reasoning behind technical decisions.";
    return { reply, sources: formatSources(chunks) };
  }

  if (intent === "strengths") {
    const chunks = retrieveChunks(trimmed, {
      allowedCategories: ["strengths"],
      topK: detailed ? 5 : 3,
      minScore: 1,
    });
    const items = chunks.length
      ? chunks
      : retrieveChunks("curiosity persistence independent learning", {
          allowedCategories: ["strengths"],
          topK: 3,
          minScore: 1,
        });
    const summary = items.map((c) => `${c.title} (${c.data.context})`).join(" ");
    return {
      reply: `Her key strengths include ${summary}`,
      sources: formatSources(items),
    };
  }

  if (intent === "development_areas") {
    const chunks = retrieveChunks("development observation", {
      allowedCategories: ["development_areas"],
      topK: detailed ? 5 : 3,
      minScore: 1,
    });
    const list = chunks.map((c) => `• ${c.title}: ${c.data.observation}`).join("\n");
    return {
      reply: `These are preliminary observations rather than confirmed traits (and can be edited or removed in her knowledge base):\n${list}`,
      sources: formatSources(chunks),
    };
  }

  if (intent === "linkedin") {
    if (!linkedInStatus.hasPosts) {
      return {
        reply: "Kalkidan’s LinkedIn posts have not been imported into this knowledge base yet, because LinkedIn restricts automated access without an authorized data export or API connection. Once she imports her exported posts, I can quote and link directly to them.",
        sources: [],
      };
    }
    const liChunks = retrieveChunks(trimmed, {
      allowedCategories: ["linkedin_post"],
      topK: 2,
      minScore: 2.0,
    });
    if (liChunks.length === 0) {
      return {
        reply: `I searched ${linkedInStatus.count} imported LinkedIn post(s), but none matched that topic.`,
        sources: [],
      };
    }
    const summary = liChunks
      .map((c) => `• (${c.date || "Post"}) "${c.text.slice(0, 180)}${c.text.length > 180 ? "…" : ""}"`)
      .join("\n");
    return {
      reply: `From Kalkidan’s LinkedIn posts:\n${summary}`,
      sources: formatSources(liChunks),
    };
  }

  if (intent === "skills") {
    const chunks = retrieveChunks(trimmed, {
      allowedCategories: ["skills"],
      topK: 3,
      minScore: 2.0,
    });
    if (chunks.length === 0) {
      return {
        reply: "Kalkidan works with Python, JavaScript, TypeScript, Java, C++, and SQL; React/Next.js/Vite on the frontend; Node.js/Express, Flask, and FastAPI on the backend; PostgreSQL/Prisma; and NumPy, Pandas, Scikit-learn, and PyTorch for data science and ML.",
        sources: [{ label: "Approved Technical Skills Inventory", url: null, epistemicStatus: "verified" }],
      };
    }
    const summary = chunks.map((c) => `${c.title}: ${c.data.items.join(", ")}`).join(" | ");
    return {
      reply: `Relevant technical skills — ${summary}.`,
      sources: formatSources(chunks),
    };
  }

  if (intent === "projects") {
    const chunks = retrieveChunks(trimmed, {
      allowedCategories: ["portfolio_project", "learning_project"],
      topK: detailed ? 3 : 1,
      minScore: 3.0,
    });
    if (chunks.length === 0) {
      return {
        reply: "Kalkidan’s five featured portfolio projects are Tera, Hobbyhouse (Hobbyroom), Campus Business Hub, MakingVillage (Kindred), and Treehouse. She also has self-directed AI/ML learning work and earlier practice builds.",
        sources: [{ label: "Approved Projects Archive", url: "#work", epistemicStatus: "verified" }],
      };
    }
    const p = chunks[0].data;
    const label = p.classification === "portfolio" ? "Portfolio Project" : "Learning / Practice Project";
    const problemPart = p.problem ? ` ${p.problem}` : "";
    const techPart = p.technologies?.length ? ` Built with ${p.technologies.slice(0, 5).join(", ")}.` : "";
    return {
      reply: `${p.name} (${label}): ${p.summary}${problemPart}${techPart}`,
      sources: formatSources([chunks[0]]),
    };
  }

  // General fallback with high relevance threshold so unrelated queries don't over-retrieve
  const generalChunks = retrieveChunks(trimmed, { topK: 1, minScore: 4.5 });
  if (generalChunks.length === 0) {
    return {
      reply: "I don’t have verified information on that in Kalkidan’s public knowledge base yet. I can answer questions about her background, education, five portfolio projects, technical skills, learning style, strengths, and Athena Nexus.",
      sources: [],
    };
  }

  return {
    reply: generalChunks[0].text,
    sources: formatSources(generalChunks),
  };
}
