/**
 * Single source of truth for all portfolio copy.
 * Components render this data; to update the site, edit this file only.
 * Every claim here is traceable to the résumé (public/private/Harshad_Fozdar_Resume.pdf).
 */
import type { Education, Experience, NavItem, Profile, Project, SkillGroup, Stat } from "./types";

export const profile: Profile = {
  name: "Harshad Fozdar",
  firstName: "Harshad",
  lastName: "Fozdar",
  role: "Full Stack Developer & AI / LLM Engineer",
  roleParts: ["Full Stack Developer", "AI / LLM Engineer"],
  location: "Jaipur, Rajasthan",
  email: "harshad622004fozdar@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshad-fozdar-85966a24a/",
  github: "https://github.com/harshadfozdar19",
  current: { title: "Full Stack Developer Intern", company: "Frautect Technologies", since: "Aug 2026" },
  pitch: {
    text: "I build and ship production products end to end: scalable backends, React / Next.js dashboards, Android apps and LLM-powered features, from AI agents and RAG pipelines to on-device computer vision.",
    emphasis: [
      "production products end to end",
      "LLM-powered features",
      "AI agents",
      "on-device computer vision",
    ],
  },
  summary: [
    {
      text: "Full Stack Developer with hands-on experience building and shipping production products end to end: scalable backends, React / Next.js dashboards, Android apps and LLM-powered features.",
      emphasis: ["Full Stack Developer", "LLM-powered features"],
    },
    {
      text: "I’ve put AI agents to work in real products with LangGraph, LLM tool / function calling, RAG pipelines, evaluation harnesses and on-device computer vision. At Frautect I shipped 330+ commits across 4 production products in under 4 months, owning features from design to Docker and CI/CD deploys on GCP.",
      emphasis: [
        "AI agents",
        "LangGraph",
        "LLM tool / function calling",
        "RAG",
        "evaluation harnesses",
        "on-device computer vision",
        "330+ commits",
        "4 production products",
        "Docker",
        "CI/CD",
        "GCP",
      ],
    },
    {
      text: "I build for scale and cost: Redis / BullMQ queues, caching, rate-limit-aware API design and PostgreSQL tuning. I use AI coding agents daily to deliver features faster without compromising quality.",
      emphasis: ["Redis / BullMQ", "PostgreSQL", "AI coding agents"],
    },
  ],
  openTo: ["Full Stack Engineering", "AI / LLM Engineering", "Backend Development", "Early-stage Startups"],
  workModes: "On-site · Hybrid · Remote",
  year: 2026,
  // Published portraits + résumé live in /public/private/. Env vars can override the paths;
  // set them to an empty string to hide the portrait or the résumé links.
  photo: process.env.NEXT_PUBLIC_PROFILE_PHOTO ?? "/private/portrait.jpg",
  photoPrint: process.env.NEXT_PUBLIC_PROFILE_PHOTO_PRINT ?? "/private/portrait-riso.png",
  resume: process.env.NEXT_PUBLIC_RESUME_URL ?? "/private/Harshad_Fozdar_Resume.pdf",
};

/** Headline numbers for the impact strip under the hero. */
export const stats: Stat[] = [
  { value: "330+", label: "commits shipped at Frautect" },
  { value: "4", label: "production products in under 4 months" },
  { value: "~100 → ~5", label: "API calls per repository after the agent rewrite" },
  { value: "92–97%", label: "logo recall from an on-device classifier" },
  { value: "6", label: "platforms watched for brand impersonation" },
  { value: "11 days", label: "from v1.0 to v1.8.2 of the Android scanner" },
];

export const experience: Experience[] = [
  {
    company: "Frautect Technologies Private Limited",
    companyShort: "Frautect",
    role: "Full Stack Developer Intern",
    location: "Jaipur, Rajasthan",
    start: "Aug 2026",
    end: "Present",
    startIso: "2026-08",
    current: true,
    summary: {
      text: "Hands-on full stack and AI engineering for a B2B brand-protection product: Python / FastAPI and TypeScript / NestJS backends, Next.js / React dashboards, Kotlin Android apps and on-device ML.",
      emphasis: [
        "Python / FastAPI",
        "TypeScript / NestJS",
        "Next.js / React",
        "Kotlin Android",
        "on-device ML",
      ],
    },
    points: [
      {
        text: "Shipped 330+ commits across 4 products in under 4 months, across backends, dashboards, Android apps and on-device ML.",
        emphasis: ["330+ commits", "4 products"],
      },
      {
        text: "Integrated AI agents into core product workflows: a LangGraph agent with tool calling and a Gemini function-calling loop with multi-provider fallback, cutting per-item analysis from ~20 s and ~100 API calls to seconds and ~5 calls.",
        emphasis: ["AI agents", "LangGraph", "Gemini function-calling", "seconds", "~5 calls"],
      },
      {
        text: "Built scalable asynchronous processing with Redis / BullMQ job queues, background workers and scheduled sweeps; used PostgreSQL row locking (FOR UPDATE SKIP LOCKED) to coordinate a distributed fleet of Android devices.",
        emphasis: ["Redis / BullMQ", "PostgreSQL"],
      },
      {
        text: "Reduced infrastructure and third-party API cost through caching, batched writes and per-call quota tracking on metered plans and rate-limited APIs.",
        emphasis: ["caching", "batched writes"],
      },
      {
        text: "Own features end to end: API research and live verification, design, implementation, testing, Docker + GitHub Actions deploys on GCP Cloud Run, and fast post-release iteration from user feedback.",
        emphasis: ["Docker + GitHub Actions", "GCP Cloud Run"],
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "TypeScript",
      "NestJS",
      "Next.js",
      "Kotlin",
      "LangGraph",
      "Gemini",
      "Redis",
      "BullMQ",
      "PostgreSQL",
      "GCP",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "ai-investigation-agent",
    title: "AI Agent Investigation Platform for GitHub Repositories",
    org: "Frautect",
    period: "Aug 2026 – Present",
    stack: ["TypeScript", "NestJS", "Next.js", "MongoDB", "Redis", "BullMQ", "LangGraph", "Python", "Gemini"],
    context: {
      text: "The platform discovers GitHub repositories that misuse a client’s brand (fake apps, phishing pages, leaked credentials) and helps analysts decide which ones need action. I built the AI layer that investigates and scores every repository automatically.",
    },
    points: [
      {
        text: "Designed and implemented an AI investigator agent with LangGraph: the agent decides which tools to call to gather evidence (repository files, committers, an SSRF-guarded live-deployment fetcher) and returns a structured verdict with supporting evidence.",
        emphasis: ["AI investigator agent", "LangGraph", "tools", "structured verdict"],
      },
      {
        text: "Built an evaluation harness to measure verdict quality and catch regressions before changing prompts, models or tools.",
        emphasis: ["evaluation harness"],
      },
      {
        text: "Re-implemented the agent in Python as a Gemini function-calling loop with OpenRouter / Groq fallback, hard token and call budgets, and evidence-ID verification so every claim maps to real evidence (reducing hallucinations), combined with a 3+-signal rules engine.",
        emphasis: ["Gemini function-calling", "OpenRouter / Groq fallback", "budgets", "hallucinations"],
      },
      {
        text: "Added bulk-analysis worklists and committer discovery on BullMQ queues.",
        emphasis: ["BullMQ"],
      },
      {
        text: "Optimised GitHub API and Redis cost with search-call caching, git ls-remote HEAD checks to skip unchanged repositories, sparse clones and batched Redis writes.",
        emphasis: ["caching", "sparse clones", "batched Redis writes"],
      },
    ],
    metric: { value: "~5", label: "API calls per repository, down from ~100" },
    featured: true,
    comparison: [
      { label: "Time per repository", before: "~20 s", after: "a few seconds", ratio: 0.15 },
      { label: "API calls per repository", before: "~100", after: "~5", ratio: 0.05 },
    ],
  },
  {
    slug: "android-device-fleet",
    title: "Android Device Fleet & On-Device ML Logo Classifier",
    org: "Frautect",
    period: "Nov 2026 – Present",
    stack: ["Kotlin", "Jetpack Compose", "ML Kit", "FastAPI", "MobileCLIP", "ONNX Runtime"],
    context: {
      text: "Brands need to find fake Instagram profiles that use their logo. I built an Android app and FastAPI server that turn a fleet of phones into an automated scanner.",
      emphasis: ["Android app", "FastAPI server"],
    },
    points: [
      {
        text: "Phones run searches, read each profile with its numeric account ID and check the profile picture for the client’s logo on the device; the server coordinates the fleet and collects results.",
        emphasis: ["on the device"],
      },
      {
        text: "Built a per-client computer-vision classifier (MobileCLIP-S1 embeddings + PP-OCRv4 OCR + perceptual hashing) running on ONNX Runtime: 92–97% recall on visible logos, 5.4% false positives, ~0.4 s per image on a phone, and 60–115 s training on a single CPU core.",
        emphasis: [
          "computer-vision classifier",
          "MobileCLIP-S1",
          "PP-OCRv4",
          "ONNX Runtime",
          "92–97% recall",
          "5.4%",
          "~0.4 s",
          "60–115 s",
        ],
      },
      {
        text: "Shipped versions 1.0 to 1.8.2 in 11 days through rapid iteration with users.",
        emphasis: ["1.0 to 1.8.2 in 11 days"],
      },
    ],
    metric: { value: "92–97%", label: "recall on visible logos, ~0.4 s per image" },
  },
  {
    slug: "brand-monitoring",
    title: "Multi-Platform Brand Monitoring System",
    org: "Frautect",
    period: "Sep 2026 – Present",
    stack: ["Python", "FastAPI", "PostgreSQL", "Playwright", "GCP"],
    context: {
      text: "A monitoring product that finds accounts and content impersonating client brands across 6 platforms (GitHub, YouTube, Instagram, Facebook, Telegram, LinkedIn).",
      emphasis: ["6 platforms"],
    },
    points: [
      {
        text: "Built discovery pipelines, risk scoring, Playwright evidence screenshots and an analyst triage workflow, running as scheduled sweeps and background workers on GCP.",
        emphasis: ["risk scoring", "Playwright", "scheduled sweeps", "background workers", "GCP"],
      },
      {
        text: "Redesigned YouTube discovery around a 100 searches/day API limit: combined OR searches per company, phrase searches, 1-unit lookalike-handle probes (12 lookalike channels found in a 120-unit test) and a per-call quota ledger.",
        emphasis: ["100 searches/day", "1-unit", "12 lookalike channels", "quota ledger"],
      },
    ],
    metric: { value: "6", label: "platforms, from GitHub to Telegram" },
  },
  {
    slug: "mobile-link-verification",
    title: "Distributed Mobile Link Verification System",
    org: "Frautect",
    period: "Oct 2026 – Present",
    stack: ["Kotlin", "Jetpack Compose", "Python", "Cloud Run", "Neon PostgreSQL"],
    context: {
      text: "Suspicious ad links behave differently on mobile networks. I built a server and Android app that open these links from real phones to reveal where they actually lead (for example, hidden WhatsApp groups).",
      emphasis: ["Android app"],
    },
    points: [
      {
        text: "Implemented distributed job leasing with PostgreSQL FOR UPDATE SKIP LOCKED so many phones work in parallel without processing the same link twice.",
        emphasis: ["PostgreSQL"],
      },
      {
        text: "Deployed on Cloud Run (scale-to-zero, low idle cost) and Render with a Neon serverless Postgres database.",
        emphasis: ["Cloud Run", "Neon"],
      },
    ],
    metric: { value: "0", label: "links processed twice, with many phones in parallel" },
  },
  {
    slug: "rag-chatbot",
    title: "RAG-Based AI Chatbot (Document Q&A System)",
    org: "Personal",
    period: "Nov – Dec 2025",
    stack: ["Python", "FastAPI", "LangChain", "Gemini", "Pinecone", "React"],
    context: {
      text: "A chatbot that lets users upload their own documents and ask questions in natural language, with answers grounded only in those documents.",
    },
    points: [
      {
        text: "Built an end-to-end RAG pipeline: document ingestion, text chunking, embedding generation, semantic retrieval and grounded answer generation, exposed through FastAPI REST APIs.",
        emphasis: ["RAG pipeline", "text chunking", "embedding generation", "semantic retrieval", "FastAPI"],
      },
      {
        text: "Generated embeddings with Google text-embedding-004 (768 dimensions) and stored them in the Pinecone vector database for similarity search across 1,000+ chunks from 10+ documents.",
        emphasis: ["768 dimensions", "Pinecone", "1,000+ chunks", "10+ documents"],
      },
      {
        text: "Integrated the Gemini LLM via LangChain with context-grounded prompts, giving concise answers and improving relevance over plain LLM responses.",
        emphasis: ["Gemini LLM", "LangChain"],
      },
      {
        text: "Built a React interface for upload and chat; kept the code modular with unit tests for the ingestion and query paths.",
        emphasis: ["React", "unit tests"],
      },
    ],
    metric: { value: "1,000+", label: "chunks searchable from 10+ documents" },
  },
  {
    slug: "ace-prep",
    title: "Ace-Prep: AI-Powered Communication Skills Platform",
    org: "Personal",
    period: "Jul – Oct 2025",
    stack: ["MongoDB", "Express", "React", "Node.js", "Gemini", "Text-to-Speech"],
    context: {
      text: "A practice platform where users rehearse real-world conversations with an AI partner and get feedback on how they communicate.",
    },
    points: [
      {
        text: "Integrated Generative AI (Google Gemini) to simulate conversations and give real-time, personalised feedback, and text-to-speech for spoken practice sessions.",
        emphasis: ["Generative AI", "Google Gemini", "real-time, personalised feedback", "text-to-speech"],
      },
      {
        text: "Built scalable backend APIs and modular frontend components on the MERN stack, with a clean user flow and UI.",
        emphasis: ["MERN stack"],
      },
      {
        text: "Analysed user behaviour and engagement metrics to iterate on features, usability and learning outcomes.",
      },
    ],
    metric: { value: "Gemini + TTS", label: "spoken practice with real-time feedback" },
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Generative AI & Agents",
    items: [
      "LLM Agents",
      "LangGraph",
      "LangChain",
      "Tool / Function Calling",
      "RAG",
      "Embeddings",
      "Prompt Engineering",
      "Multi-Provider LLM Fallback",
      "Evaluation Harnesses",
      "Gemini",
      "OpenRouter",
      "Groq",
      "Text-to-Speech",
    ],
    highlights: [
      "LLM Agents",
      "LangGraph",
      "LangChain",
      "Tool / Function Calling",
      "RAG",
      "Evaluation Harnesses",
    ],
  },
  {
    title: "Machine Learning",
    items: [
      "Computer Vision",
      "MobileCLIP",
      "OCR (PP-OCRv4)",
      "ONNX Runtime",
      "ML Kit",
      "Perceptual Hashing",
      "On-Device Inference",
    ],
    highlights: ["Computer Vision", "ONNX Runtime"],
  },
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript (ES6+)", "Kotlin", "SQL", "C++"],
    highlights: ["Python", "TypeScript"],
  },
  {
    title: "Backend",
    items: [
      "FastAPI",
      "NestJS",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Auth",
      "Redis",
      "BullMQ",
      "Background Workers",
      "Job Scheduling",
    ],
    highlights: ["FastAPI", "NestJS", "Node.js", "REST APIs", "Redis", "BullMQ"],
  },
  {
    title: "Frontend & Mobile",
    items: [
      "React.js",
      "Next.js",
      "HTML5",
      "CSS3",
      "MERN Stack",
      "Android (Kotlin, Jetpack Compose, WebView)",
    ],
    highlights: ["React.js", "Next.js"],
  },
  {
    title: "Databases",
    items: [
      "PostgreSQL (indexing, query tuning, row locking)",
      "MongoDB",
      "MySQL",
      "Pinecone",
      "Vector Databases",
    ],
    highlights: ["PostgreSQL (indexing, query tuning, row locking)", "MongoDB", "Pinecone"],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "GCP (Cloud Run, Secret Manager, Cloud Storage)",
      "Docker",
      "GitHub Actions CI/CD",
      "Render",
      "Neon",
      "Git",
    ],
    highlights: ["GCP (Cloud Run, Secret Manager, Cloud Storage)", "Docker", "GitHub Actions CI/CD"],
  },
  {
    title: "Automation & Testing",
    items: [
      "Playwright",
      "Web Scraping",
      "Third-Party APIs (GitHub, YouTube, Telegram)",
      "Unit & Regression Testing",
      "Postman",
    ],
    highlights: ["Playwright"],
  },
  {
    title: "Engineering Practices",
    items: [
      "System Design",
      "Caching",
      "Rate Limiting & Quota Management",
      "Concurrency Control",
      "Cost Optimisation",
      "AI-Assisted Development (Claude Code)",
    ],
  },
];

export const education: Education = {
  school: "Chandigarh University",
  degree: "B.E. / B.Tech in Computer Science and Engineering",
  location: "Mohali, Punjab",
  period: "2022 – 2026",
  grade: "CGPA 7.70",
};

/** Page sections in order. The nav, the menu and the e2e tests all follow this list. */
export const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

/** Supporting copy for section intros and the footer. */
export const sectionCopy = {
  aboutKicker: "About",
  aboutTitle: "Shipping, not just prototyping",
  workKicker: "Experience",
  workTitle: "Where I ship",
  projectsKicker: "Selected projects",
  projectsTitle: "Things I’ve built",
  projectsIntro:
    "Four production systems from my work at Frautect and two personal AI products. Each one starts with a real problem and ends with a number.",
  skillsKicker: "Toolkit",
  skillsTitle: "What I work with",
  contactKicker: "Contact",
  contactTitle: "Let’s build something that ships",
  contactLead:
    "I’m looking for roles where I can build production systems end to end, from backend and AI to the UI people use, with a team that cares about shipping.",
  heroStickerLabel: "commits shipped",
  heroStickerNote: "4 products · under 4 months",
  projectsMoreTitle: "Want the full story?",
  projectsMoreBody:
    "Every project here is on my résumé with its stack and dates. I’m happy to walk through the architecture of any of them.",
  footerTagline: "Printed in Jaipur, two inks on paper.",
  colophon: "Built with Next.js & TypeScript",
} as const;
