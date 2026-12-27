# Kalkidan Shewit — The Quiet Stack

Personal portfolio of **Kalkidan Shewit**, an Information Systems student drawn to software development, full-stack systems, and artificial intelligence / machine learning.

Built as an editorial, paper-and-correspondence portfolio with light and dark themes, distinct desktop and mobile layouts, interactive project envelopes, a retrieval-based personal AI assistant, a generated one-page ATS-friendly CV, and a Brevo-backed contact form.

---

## Features

- **Editorial Design & Theme Switching**: Warm parchment light mode and deep forest-slate dark mode with consistent branding across desktop and mobile.
- **Hero & Downloadable CV**: Full-bleed botanical butterfly composition on desktop (simplified text-focused hero on mobile) with a one-click `Download CV` action serving a generated one-page PDF.
- **About Me (`The Quiet Gazette`)**: Newspaper-style editorial introduction featuring a studio portrait.
- **Interactive Project Envelopes**: Five physical-style open envelopes with project-specific color palettes and website sneak peeks that expand to reveal project details, problems addressed, key features, tech stacks, and links.
- **Retrieval-Based AI Assistant**: Local knowledge assistant (`src/knowledge/`) with a 3D studio character, intent-based category filtering, source attribution, and support for importing LinkedIn post exports.
- **Technical Skills & Athena Nexus**: Categorized skills index and a community banner highlighting Kalkidan's role as Co-founder of **Athena Nexus — Women Community**.
- **Contact Form (`api/contact.js`)**: Validated contact form wired to a Vercel serverless function using the Brevo Transactional Email API, with honeypot spam protection, rate limiting, and a direct `mailto:` fallback.

---

## Featured Projects

1. **Tera** — Smart queue-management and waiting-time prediction platform ([Live](https://tera-gilt.vercel.app/))
2. **Hobbyhouse (Hobbyroom)** — Personal hobby documentation and discovery platform ([Live](https://hobbyroom.vercel.app/) · [GitHub](https://github.com/kalkidan404/Hobbyroom))
3. **Campus Business Hub** — Mobile-friendly marketplace for student-owned businesses at AAU 4 Kilo ([Live](https://campus-buisness-hub.vercel.app/) · [GitHub](https://github.com/kalkidan404/campus_buisness_hub))
4. **MakingVillage (Kindred)** — Community activity discovery and participation platform ([Live](https://kindred-six-ecru.vercel.app/) · [GitHub](https://github.com/kalkidan404/MakingVillage))
5. **Treehouse** — Physical book-sharing and reading club community library ([Live](https://treehouse-black.vercel.app/) · [GitHub](https://github.com/kalkidan404/Treehouse))

---

## Tech Stack

- **Frontend**: React 19, Vite 8, CSS (custom editorial design tokens)
- **Backend / Serverless**: Vercel Serverless Function (`api/contact.js`) + Brevo API
- **Tooling**: PDFKit (`scripts/generate-cv.mjs`), ESLint

---

## Project Structure

```text
├── api/contact.js              # Brevo transactional email endpoint (POST /api/contact)
├── public/                     # Static images, butterfly SVG, and generated CV PDF
├── scripts/
│   ├── generate-cv.mjs         # Generates public/Kalkidan_Shewit_CV.pdf from src/data/cvData.json
│   ├── import-linkedin.mjs     # Imports LinkedIn Shares.csv or JSON exports into the knowledge base
│   └── test-assistant.mjs      # Verifies retrieval and response behavior across test queries
└── src/
    ├── components/             # Navbar, Hero, AboutSection, WorkSection, SkillsSection, CommunitySection, ContactSection, Footer, ButterflyCursor
    ├── data/                   # portfolioData.js and cvData.json
    └── knowledge/              # Modular 10-category knowledge base, retriever.js, and assistantEngine.js
```

---

## Running Locally

1. **Clone and install dependencies**

   ```bash
   git clone https://github.com/kalkidan404/Portfolio-v2.git
   cd Portfolio-v2
   npm install
   ```

2. **Configure environment variables (for contact form email delivery)**

   Copy `.env.example` to `.env` and fill in your Brevo credentials:

   ```env
   BREVO_API_KEY=your_brevo_api_key_here
   BREVO_SENDER_EMAIL=your_verified_brevo_sender_email
   BREVO_SENDER_NAME=Kalkidan Shewit
   CONTACT_TO_EMAIL=kalrokal000@gmail.com
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server (includes `/api/contact` local middleware) |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npm run generate-cv` | Regenerate `public/Kalkidan_Shewit_CV.pdf` from `src/data/cvData.json` |
| `npm run import-linkedin -- <file> [--approve]` | Import exported LinkedIn posts into `src/knowledge/data/linkedinPosts.json` |
