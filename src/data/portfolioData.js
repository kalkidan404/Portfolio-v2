export const PROFILE = {
  name: "Kalkidan Shewit",
  shortName: "Kalkidan",
  brandSub: "THE QUIET STACK / VOL. 01",
  role: "Information Systems Student",
  location: "Addis Ababa, Ethiopia",
  email: "kalrokal000@gmail.com",
  github: "https://github.com/kalkidan404",
  linkedin: "https://www.linkedin.com/in/kalkidan-shewit-9601a8367",
  x: "https://x.com/Kalkidan404",
  cvPath: "/Kalkidan_Shewit_CV.pdf",
  cvFilename: "Kalkidan_Shewit_CV.pdf",
};

export const ABOUT_COPY = {
  eyebrow: "A NOTE FROM THE EDITOR",
  heading: "A curious mind, an open notebook.",
  paragraphs: [
    "I’m Kalkidan, a third-year Information Systems student drawn to software development, artificial intelligence, machine learning, and thoughtful system design. I’m interested in the space between how a system works underneath and how it feels for the person actually using it.",
    "I learn best through practical implementation—building full-stack applications, designing databases and REST APIs, experimenting with machine learning workflows, and refining each detail until it solves a real-world problem cleanly.",
  ],
  signoff: "— Kalkidan",
};

export const PROJECTS = [
  {
    id: "tera",
    index: "01",
    category: "QUEUE MANAGEMENT PLATFORM",
    title: "Tera",
    envelopeColors: {
      body: "#d7ecff",
      flap: "#acd7fa",
      seal: "#0250a9",
    },
    description:
      "A smart, multi-industry queue-management and waiting-time prediction platform built for Ethiopia, helping people find services, join queues remotely, and track live wait estimates.",
    problem:
      "Addresses long, unpredictable physical waiting lines at service centers by giving customers transparent queue status and estimated wait times before they arrive.",
    features: [
      "Service discovery and live queue status tracking (people ahead & estimated wait)",
      "Remote queue joining and queue notifications",
      "Multi-counter scheduling, priority handling, and provider/admin workflows",
    ],
    stack: ["React", "TypeScript", "System Design", "Queue Engine", "API Design"],
    live: "https://tera-gilt.vercel.app/",
    github: null,
  },
  {
    id: "hobbyhouse",
    index: "02",
    category: "HOBBY DOCUMENTATION & COMMUNITY",
    title: "Hobbyhouse (Hobbyroom)",
    envelopeColors: {
      body: "#e7e2df",
      flap: "#cdc5bf",
      seal: "#634b3e",
    },
    description:
      "A personal hobby documentation and discovery platform (branded live as Hobbyroom) where people create Hobby Spaces, log learning through Records, organize Projects, and connect with peers.",
    problem:
      "Gives makers and learners a dedicated, calm space to document ongoing hobby progress—private or public—without the noise of mainstream social feeds.",
    features: [
      "Personal Hobby Spaces with configurable public or private visibility",
      "Structured Records, Projects, and activity heatmap tracking",
      "TypeScript Express backend with Prisma, PostgreSQL, JWT, and Cloudinary",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Cloudinary",
    ],
    live: "https://hobbyroom.vercel.app/",
    github: "https://github.com/kalkidan404/Hobbyroom",
  },
  {
    id: "campus-business-hub",
    index: "03",
    category: "CAMPUS MARKETPLACE",
    title: "Campus Business Hub",
    envelopeColors: {
      body: "#d9c6ca",
      flap: "#c4a7ae",
      seal: "#4C1924",
    },
    description:
      "A mobile-friendly web marketplace connecting student-owned businesses with students at and around Addis Ababa University (4 Kilo campus) to discover products, services, and bookings.",
    problem:
      "Solves the fragmented discovery of student-run businesses on campus, where offerings were previously scattered across word-of-mouth and group chats.",
    features: [
      "Four user roles: visitors, students, business owners, and administrators",
      "Business profiles, categorized listings, bookings, and customer reviews",
      "Flask REST API with session/CSRF protection, Neon PostgreSQL, and Cloudinary",
    ],
    stack: [
      "React",
      "JavaScript",
      "Vite",
      "Python",
      "Flask",
      "PostgreSQL",
      "SQLAlchemy",
      "Cloudinary",
    ],
    live: "https://campus-buisness-hub.vercel.app/",
    github: "https://github.com/kalkidan404/campus_buisness_hub",
  },
  {
    id: "makingvillage",
    index: "04",
    category: "COMMUNITY & ACTIVITY PLATFORM",
    title: "MakingVillage (Kindred)",
    envelopeColors: {
      body: "#d5dec9",
      flap: "#a8b995",
      seal: "#526b43",
    },
    description:
      "A community-centered platform (branded live as Kindred — Good things happen together) designed for discovering shared activities and coordinating meaningful participation.",
    problem:
      "Helps people find local, purposeful group activities and stay connected with their community in a warm, approachable interface.",
    features: [
      "Activity discovery feed and personal 'My activities' tracking",
      "Light and dark theme support with editorial typography",
      "Responsive community-first navigation and authentication flows",
    ],
    stack: ["React", "JavaScript", "Vite", "Tailwind CSS"],
    live: "https://kindred-six-ecru.vercel.app/",
    github: "https://github.com/kalkidan404/MakingVillage",
  },
  {
    id: "treehouse",
    index: "05",
    category: "BOOK SHARING & COMMUNITY LIBRARY",
    title: "Treehouse",
    envelopeColors: {
      body: "#e2d4be",
      flap: "#c8b291",
      seal: "#75492a",
    },
    description:
      "A physical book-sharing and community library platform where readers discover books, offer their own for borrowing, swapping, selling, or renting, message readers, and join reading clubs.",
    problem:
      "Makes physical books easier to circulate within local reading communities instead of letting them sit unread on shelves.",
    features: [
      "Borrow, swap, sell, and rent book listings with availability management",
      "Reader connections and real-time direct messaging powered by Socket.IO",
      "Public and private invite-only reading clubs with JWT & Prisma/PostgreSQL",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Supabase",
      "Socket.IO",
    ],
    live: "https://treehouse-black.vercel.app/",
    github: "https://github.com/kalkidan404/Treehouse",
  },
];

export const SKILL_GROUPS = [
  {
    index: "INDEX 01",
    title: "Programming languages",
    items: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL"],
  },
  {
    index: "INDEX 02",
    title: "Frontend development",
    items: ["HTML", "CSS", "React", "Next.js", "Vite", "Tailwind CSS"],
  },
  {
    index: "INDEX 03",
    title: "Backend development",
    items: ["Node.js", "Express.js", "Flask", "FastAPI", "REST APIs"],
  },
  {
    index: "INDEX 04",
    title: "Data science & numerical computing",
    items: ["NumPy", "Pandas", "Matplotlib"],
  },
  {
    index: "INDEX 05",
    title: "Machine learning",
    items: [
      "Scikit-learn",
      "Data preprocessing",
      "Feature engineering",
      "Regression",
      "Classification",
      "Clustering",
      "PCA",
      "Cross-validation",
      "Model evaluation",
    ],
  },
  {
    index: "INDEX 06",
    title: "Deep learning",
    items: ["PyTorch", "Neural Networks", "CNN", "RNN", "LSTM", "NLP"],
  },
  {
    index: "INDEX 07",
    title: "Databases",
    items: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Prisma ORM",
      "Supabase",
      "Neon",
    ],
  },
  {
    index: "INDEX 08",
    title: "Tools & platforms",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "VS Code",
      "Figma",
      "Docker",
      "Vercel",
      "Render",
      "Netlify",
      "Cloudinary",
    ],
  },
];

export const COMMUNITY = {
  eyebrowDesktop: "04 / ATHENA NEXUS — WOMEN COMMUNITY",
  eyebrowMobile: "04 / IN COMMUNITY",
  title: "ATHENA NEXUS — WOMEN COMMUNITY",
  role: "CO-FOUNDER",
  headlineStart: "Good things",
  headlineAccent: "grow together.",
  description:
    "As Co-founder of Athena Nexus — Women Community, I help build a welcoming space where women connect, collaborate, and learn from one another. Our purpose is rooted in shared learning, mutual support, and empowering women in both personal and professional growth.",
  ctaLabel: "Ask me about Athena Nexus",
};

export const ASSISTANT_PROMPTS = [
  { id: "background", label: "Background" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "interests", label: "Interests" },
  { id: "experience", label: "Experience" },
];

const ASSISTANT_ANSWERS = {
  background:
    "I’m Kalkidan Shewit, an Information Systems student based in Addis Ababa, Ethiopia. I enjoy building practical full-stack web applications and exploring how software, data, and AI/ML can solve everyday problems.",
  education:
    "I am currently a third-year university student studying Information Systems, focusing on software development, database systems, system design, and artificial intelligence.",
  skills:
    "I work across the stack with Python, JavaScript, TypeScript, React, Next.js, Node.js/Express, Flask, FastAPI, and PostgreSQL/Prisma. On the AI & data side, I use NumPy, Pandas, Scikit-learn, and PyTorch.",
  projects:
    "My featured projects are Tera (smart queue management), Hobbyhouse/Hobbyroom (hobby documentation & community), Campus Business Hub (AAU 4 Kilo student marketplace), MakingVillage/Kindred (community & activities), and Treehouse (physical book-sharing & reading clubs).",
  interests:
    "I’m especially drawn to full-stack engineering, AI & machine learning, system architecture, and community building—including co-founding Athena Nexus to support women in learning and growing together.",
  experience:
    "My hands-on experience comes from designing, building, and deploying full-stack projects—covering REST APIs, relational databases, real-time messaging, and system architecture—alongside co-founding Athena Nexus.",
};

export function getAssistantReply(input) {
  const q = input.trim().toLowerCase();
  if (!q) return ASSISTANT_ANSWERS.background;

  if (q === "background" || q.includes("who") || q.includes("about") || q.includes("kalkidan")) {
    return ASSISTANT_ANSWERS.background;
  }
  if (q === "education" || q.includes("study") || q.includes("school") || q.includes("university") || q.includes("degree")) {
    return ASSISTANT_ANSWERS.education;
  }
  if (q === "skills" || q.includes("stack") || q.includes("tech") || q.includes("python") || q.includes("react") || q.includes("ml") || q.includes("ai")) {
    return ASSISTANT_ANSWERS.skills;
  }
  if (q === "projects" || q.includes("treehouse") || q.includes("campus") || q.includes("hobby") || q.includes("makingvillage") || q.includes("kindred") || q.includes("tera") || q.includes("work")) {
    return ASSISTANT_ANSWERS.projects;
  }
  if (q === "interests" || q.includes("athena") || q.includes("community") || q.includes("passion") || q.includes("hobby")) {
    return ASSISTANT_ANSWERS.interests;
  }
  if (q === "experience" || q.includes("intern") || q.includes("job") || q.includes("built")) {
    return ASSISTANT_ANSWERS.experience;
  }
  if (q.includes("cv") || q.includes("resume") || q.includes("download")) {
    return "You can download my one-page CV directly from the Hero section using the Download CV button!";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("hire")) {
    return `You can reach me directly at ${PROFILE.email}, or use the Correspondence section below to send an email or copy a message draft.`;
  }

  return "I can tell you about Kalkidan’s background, education, technical skills, her five featured projects (Tera, Hobbyhouse, Campus Business Hub, MakingVillage, Treehouse), Athena Nexus, or how to download her CV.";
}
