import profile from "./data/profile.json" with { type: "json" };
import projectsData from "./data/projects.json" with { type: "json" };
import skillsData from "./data/skills.json" with { type: "json" };
import strengthsData from "./data/strengths.json" with { type: "json" };
import devAreasData from "./data/developmentAreas.json" with { type: "json" };
import learningStyleData from "./data/learningStyle.json" with { type: "json" };
import interestsData from "./data/interests.json" with { type: "json" };
import linkedinData from "./data/linkedinPosts.json" with { type: "json" };

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "being",
  "have", "has", "had", "do", "does", "did", "will", "would", "could",
  "should", "can", "may", "might", "must", "to", "of", "in", "for", "on",
  "with", "at", "by", "from", "about", "as", "into", "through", "during",
  "and", "or", "but", "if", "then", "than", "so", "what", "which", "who",
  "whom", "how", "when", "where", "why", "she", "her", "hers", "he", "his",
  "they", "their", "it", "its", "me", "my", "you", "your", "i", "tell",
  "does", "kind", "type", "some", "any", "more", "most",
]);

const SYNONYM_MAP = {
  weakness: ["development", "improve", "improvement", "observation", "perfectionism", "prioritization"],
  weaknesses: ["development", "improve", "improvement", "observation", "perfectionism", "prioritization"],
  improve: ["development", "weakness", "observation", "growth"],
  flaws: ["development", "observation"],
  strength: ["strengths", "good", "strong", "curiosity", "persistence"],
  strengths: ["strength", "good", "strong", "curiosity", "persistence"],
  study: ["education", "university", "information", "systems", "student", "third-year"],
  studying: ["education", "university", "information", "systems", "student"],
  school: ["education", "university", "information", "systems"],
  degree: ["education", "bachelor", "information", "systems"],
  learn: ["learning", "style", "principle", "understand", "debug", "explain"],
  learning: ["style", "principle", "understand", "ml", "self-directed"],
  approach: ["learning", "style", "working", "documentation-first"],
  work: ["projects", "working", "portfolio", "tera", "hobbyroom", "treehouse"],
  ml: ["machine", "learning", "scikit-learn", "pytorch", "data", "science"],
  ai: ["artificial", "intelligence", "machine", "learning", "pytorch", "nlp"],
  post: ["linkedin", "posts", "written", "shared", "article"],
  posts: ["linkedin", "post", "written", "shared"],
  written: ["linkedin", "posts", "shared"],
  linkedin: ["posts", "post", "written", "shared", "profile"],
  community: ["athena", "nexus", "women", "co-founder"],
  hobbyhouse: ["hobbyroom", "hobby", "spaces", "records"],
  hobbyroom: ["hobbyhouse", "hobby", "spaces", "records"],
  makingvillage: ["kindred", "activities", "community"],
  kindred: ["makingvillage", "activities", "community"],
  cv: ["resume", "download", "profile", "skills"],
  resume: ["cv", "download", "profile", "skills"],
};

export function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9+#-]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function expandQueryTokens(tokens) {
  const expanded = new Set(tokens);
  for (const t of tokens) {
    const syns = SYNONYM_MAP[t];
    if (syns) {
      syns.forEach((s) => expanded.add(s));
    }
  }
  return Array.from(expanded);
}

export function buildKnowledgeIndex() {
  const chunks = [];

  if (profile.publicApproved) {
    chunks.push({
      id: "profile-identity",
      category: "profile",
      title: "Professional Identity",
      text: `${profile.name} — ${profile.headline}. ${profile.introduction}`,
      tags: ["kalkidan", "who", "developer", "background", "profile", "information systems", "accessibility", "ai"],
      source: profile.source,
      epistemicStatus: "verified",
      data: profile,
    });

    chunks.push({
      id: "profile-education",
      category: "education",
      title: "Education",
      text: `${profile.education.degree} (${profile.education.year}). Focus areas: ${profile.education.focusAreas.join(", ")}.`,
      tags: ["education", "university", "student", "degree", "information systems", "third-year", "studying"],
      source: profile.source,
      epistemicStatus: "verified",
      data: profile.education,
    });

    for (const c of profile.community) {
      chunks.push({
        id: "community-athena-nexus",
        category: "community",
        title: `${c.organization} (${c.role})`,
        text: `${c.role} of ${c.organization}. ${c.description}`,
        tags: ["athena nexus", "community", "women", "co-founder", "leadership"],
        source: profile.source,
        epistemicStatus: "verified",
        data: c,
      });
    }
  }

  if (projectsData.publicApproved) {
    for (const p of projectsData.items) {
      const tagList = [
        p.name.toLowerCase(),
        p.classification,
        ...(p.technologies || []).map((t) => t.toLowerCase()),
      ];
      chunks.push({
        id: `project-${p.id}`,
        category: p.classification === "portfolio" ? "portfolio_project" : "learning_project",
        title: p.name,
        text: `${p.name} [${p.classification} — ${p.status}]: ${p.summary} ${p.problem || ""} ${(p.features || []).join(" ")} Technologies: ${(p.technologies || []).join(", ")}.`,
        tags: tagList,
        source: p.source,
        url: p.liveUrl || p.githubUrl || null,
        epistemicStatus: "verified",
        data: p,
      });
    }
  }

  if (skillsData.publicApproved) {
    for (const cat of skillsData.categories) {
      chunks.push({
        id: `skills-${cat.name.toLowerCase().replace(/\s+/g, "-")}`,
        category: "skills",
        title: cat.name,
        text: `${cat.name}: ${cat.items.join(", ")}.`,
        tags: ["skills", "tech", "stack", cat.name.toLowerCase(), ...cat.items.map((i) => i.toLowerCase())],
        source: skillsData.source,
        epistemicStatus: "verified",
        data: cat,
      });
    }
  }

  if (strengthsData.publicApproved) {
    for (const s of strengthsData.items) {
      chunks.push({
        id: `strength-${s.strength.toLowerCase().replace(/\s+/g, "-")}`,
        category: "strengths",
        title: s.strength,
        text: `${s.strength}: ${s.context}`,
        tags: ["strength", "strengths", s.strength.toLowerCase()],
        source: strengthsData.source,
        epistemicStatus: "verified",
        data: s,
      });
    }
  }

  if (devAreasData.publicApproved) {
    for (const d of devAreasData.items) {
      chunks.push({
        id: `dev-area-${d.id}`,
        category: "development_areas",
        title: d.area,
        text: `${d.area} (preliminary observation): ${d.observation}`,
        tags: ["development", "weakness", "improve", "observation", d.area.toLowerCase()],
        source: "Preliminary Observations (Editable)",
        epistemicStatus: "preliminary_observation",
        data: d,
      });
    }
  }

  if (learningStyleData.publicApproved) {
    chunks.push({
      id: "learning-style",
      category: "learning_style",
      title: "Working & Learning Style",
      text: `Learning principle: ${learningStyleData.principle}. ${learningStyleData.habits.join(" ")}`,
      tags: ["learning", "working", "style", "principle", "documentation-first", "approach", "debug"],
      source: learningStyleData.source,
      epistemicStatus: "verified",
      data: learningStyleData,
    });
  }

  if (interestsData.publicApproved) {
    chunks.push({
      id: "interests-direction",
      category: "interests",
      title: "Interests & Professional Direction",
      text: `Technical and professional interests: ${interestsData.interests.join(", ")}.`,
      tags: ["interests", "ambitions", "direction", "career", ...interestsData.interests.map((i) => i.toLowerCase())],
      source: interestsData.source,
      epistemicStatus: "verified",
      data: interestsData,
    });
  }

  for (const post of linkedinData.posts || []) {
    if (post.publicApproved !== true) continue;
    chunks.push({
      id: post.id,
      category: "linkedin_post",
      title: `LinkedIn Post (${post.date || "Undated"})`,
      text: post.text,
      tags: ["linkedin", "post", ...(post.topics || [])],
      source: `LinkedIn Post (${post.date || "Undated"})`,
      url: post.url || null,
      date: post.date || null,
      epistemicStatus: "verified",
      data: post,
    });
  }

  return chunks;
}

const KNOWLEDGE_INDEX = buildKnowledgeIndex();

export function getLinkedInStatus() {
  const approvedPosts = (linkedinData.posts || []).filter((p) => p.publicApproved === true);
  return {
    hasPosts: approvedPosts.length > 0,
    count: approvedPosts.length,
    status: linkedinData.status,
  };
}

export function retrieveChunks(
  query,
  { topK = 3, allowedCategories = null, minScore = 2.0 } = {}
) {
  const rawTokens = tokenize(query);
  const nonIdentityTokens = rawTokens.filter(
    (t) => t !== "kalkidan" && t !== "shewit" && t !== "her" && t !== "she"
  );
  const queryTokens = expandQueryTokens(rawTokens);

  if (queryTokens.length === 0) {
    return [];
  }

  const matchTokens =
    nonIdentityTokens.length > 0
      ? expandQueryTokens(nonIdentityTokens)
      : queryTokens;

  const candidates = allowedCategories
    ? KNOWLEDGE_INDEX.filter((c) => allowedCategories.includes(c.category))
    : KNOWLEDGE_INDEX;

  const scored = candidates
    .map((chunk) => {
      const haystack = `${chunk.title} ${chunk.text} ${chunk.tags.join(" ")}`.toLowerCase();
      const titleLower = chunk.title.toLowerCase();
      const tagSet = new Set(chunk.tags.map((t) => t.toLowerCase()));

      let score = 0;
      for (const token of matchTokens) {
        const isOriginal = rawTokens.includes(token);
        const weight = isOriginal ? 2.0 : 1.0;

        if (titleLower.includes(token)) score += 3.5 * weight;
        if (tagSet.has(token)) score += 2.5 * weight;
        if (haystack.includes(token)) score += 1.0 * weight;
      }

      return { chunk, score };
    })
    .filter((item) => item.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return scored.map((s) => s.chunk);
}
