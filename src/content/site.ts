/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every fact below is taken from Muhammad Sami's CV (Dec 2026), cover letter,
 *  or public GitHub repositories. Edit this file to update the site — no
 *  component changes needed.
 *
 *  Search for "TODO" to find values that still need to be confirmed/added.
 */

export type LinkSet = {
  github?: string;
  live?: string;
};

export const site = {
  /** Production URL — used for canonical links, sitemap and Open Graph. */
  // Public URL of the site. Set NEXT_PUBLIC_SITE_URL when deploying; when you get
  // a custom domain, change the value in .github/workflows/deploy.yml (or here).
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://msami936.github.io/portfolio",
  locale: "en_US",
};

export const profile = {
  name: "Muhammad Sami",
  role: "Software Engineer",
  roles: ["Software Engineer", "Full-Stack Engineer", "AI Engineer", "AI Research Engineer"],
  location: "Helsinki, Finland",
  // Shown as a live indicator in the hero. Set to null to hide.
  availability: "Open to full-time roles",
  email: "muhammad.sami@helsinki.fi", // TODO: swap for a personal professional email if preferred
  resume: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/resume.pdf`, // TODO: add your CV as public/resume.pdf
  links: {
    github: "https://github.com/msami936",
    linkedin: "https://www.linkedin.com/in/muhammad-sami-ai/",
  },
  // TODO (optional): add a profile photo at public/profile.jpg and set the path here.
  photo: null as string | null,
  headline: {
    lead: "Software engineer building",
    // The accent rotates through these. The first is the default, is used in
    // the accessible sentence, and must be the widest phrase: a later phrase
    // that paints larger would register as a new (late) LCP element.
    accent: ["LLM-powered products", "intelligent systems", "multi-agent AI", "scalable platforms"],
    tail: "that ship to production.",
  },
  summary:
    "I'm Muhammad Sami, a Software Engineer and Computer Science Master's student at the University of Helsinki. I build scalable software products and explore the intersection of AI, LLMs, and intelligent autonomous systems.",
};

/** Four scannable, CV-verifiable facts for the hero. */
export const highlights = [
  { value: "2 yrs", label: "full-time production engineering" },
  { value: "4.57/5", label: "MSc average, University of Helsinki" },
  { value: "24B", label: "parameter LLM self-hosted on CSC Roihu" },
  { value: "15th", label: "final private leaderboard, Kaggle" },
];

export const about = {
  paragraphs: [
    "I spent the first two years of my career shipping production web applications at PITB, BlackWolf Solution and Softerio Solutions, owning features from requirements to deployment and post-release support across MERN, Laravel/PHP and Python stacks.",
    "Today I'm completing an MSc in Computer Science at the University of Helsinki (Software Engineering track: scalable systems, MLOps and AI/ML integration). My thesis, with the Empirical Software Engineering Group, studies how multi-agent LLM coding systems should coordinate, evaluated on SWE-bench Lite with a 24B-parameter model I host on CSC's Roihu supercomputer.",
  ],
  principles: [
    {
      title: "Root causes over patches",
      body: "Trace a reported issue to the real cause, then fix it so it stays fixed.",
    },
    {
      title: "Reproducible by default",
      body: "Experiments and deployments should behave the same way every time they run.",
    },
    {
      title: "Guardrails around AI",
      body: "LLMs are powerful components. Systems around them should be checkable, auditable and safe to refuse.",
    },
  ],
};

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  skills: string[];
  evidence: string;
};

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    blurb: "Responsive, component-driven interfaces.",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS"],
    evidence: "AimoAssist · ExactFlow · Mr. Singh POS · Full Stack Open",
  },
  {
    id: "backend",
    title: "Backend Engineering",
    blurb: "Secure APIs and service logic.",
    skills: ["Node.js", "Express", "Python", "FastAPI", "PHP / Laravel", "REST APIs", "GraphQL", "JWT auth"],
    evidence: "Softerio Solutions · BlackWolf Solution · PITB",
  },
  {
    id: "ai",
    title: "AI & Intelligent Systems",
    blurb: "Agents, retrieval and applied ML.",
    skills: ["LLM agents", "Multi-agent systems", "MCP", "RAG", "Vector search", "scikit-learn", "XGBoost", "Optuna", "MLflow"],
    evidence: "MSc thesis · AimoAssist · Adaptive RAG · Kaggle NPF",
  },
  {
    id: "infra",
    title: "Databases & Infrastructure",
    blurb: "Data stores, containers, clusters.",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "SQLite", "Docker", "Kubernetes", "CI/CD", "Linux", "HPC"],
    evidence: "DevOps with Kubernetes · GitOps todo app · CSC Roihu",
  },
  {
    id: "tools",
    title: "Developer Tools & Practice",
    blurb: "How the work gets shipped.",
    skills: ["Git & GitHub", "GitHub Actions", "Software testing", "Software architecture", "OpenTelemetry", "Agile / Scrum"],
    evidence: "Every project on this page",
  },
];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  status?: string;
  problem: string;
  solution: string;
  contribution: string;
  stack: string[];
  points?: string[];
  links: LinkSet;
  visual: "agents" | "rag" | "aimo" | "nopea" | "gitops" | "tasks" | "exactflow" | "pos" | "kaggle";
};

/** The three large, editorial feature projects. */
export const featuredProjects: Project[] = [
  {
    slug: "ai-agents-for-software-engineering",
    title: "AI Agents for Software Engineering",
    kicker: "MSc thesis research",
    status: "Aug — Dec 2026",
    problem:
      "Multi-agent LLM coding systems are growing fast, but there is little controlled evidence on how the agents should coordinate: through a central orchestrator, or as peers.",
    solution:
      "I build and benchmark multi-agent coding workflows that compare centralized and peer-to-peer coordination architectures on SWE-bench Lite, using a locally hosted 24B-parameter model on CSC's Roihu supercomputer, with experiments designed for reproducible comparison on shared HPC infrastructure.",
    contribution: "Sole researcher: architecture design, experiment pipeline, HPC deployment and evaluation.",
    stack: ["Python", "LLM agents", "SWE-bench Lite", "24B open-weight LLM", "CSC Roihu (HPC)", "Linux"],
    points: [
      "Multi-agent systems",
      "LLM-based software engineering",
      "Centralized vs peer-to-peer coordination",
      "SWE-bench Lite evaluation",
      "Distributed AI architectures",
    ],
    links: {},
    visual: "agents",
  },
  {
    slug: "adaptive-rag",
    title: "Adaptive RAG Retrieval System",
    kicker: "Vector retrieval infrastructure for LLMs",
    problem:
      "Static retrieval pipelines fetch the same depth for every query and go stale as knowledge changes, trading off accuracy, latency and memory.",
    solution:
      "Designed a RAG architecture connecting LLMs to vector databases for semantic search and grounded generation. Evaluated HNSW, IVF and Product Quantization on retrieval accuracy and memory efficiency, and proposed adaptive retrieval: query-dependent depth, vector-symbolic filtering and continuous re-embedding.",
    contribution: "Architecture design, ANN index evaluation and the adaptive retrieval proposal.",
    stack: ["LLMs", "Vector databases", "HNSW", "IVF", "Product Quantization", "Semantic search"],
    points: [
      "HNSW",
      "Inverted File Index (IVF)",
      "Product Quantization (PQ)",
      "Accuracy vs latency",
      "Vector-symbolic filtering",
      "Adaptive retrieval depth",
      "Continuous re-embedding",
    ],
    links: {},
    visual: "rag",
  },
  {
    slug: "aimoassist",
    title: "AimoAssist",
    kicker: "Junction 2026 hackathon · Trusted AI ordering agent for Valio Aimo",
    problem:
      "Professional kitchens order from catalogs of thousands of product codes. An AI ordering agent is only useful if it can be trusted with allergens, diets and budgets.",
    solution:
      "An agent that turns text, voice, photo or Telegram requests into a full cart in about 10 seconds, working from dishes and guest counts. Gemini handles multimodal understanding and matching over a 17,546-product SQLite FTS5 catalog, exposed to other agents via MCP and OpenAPI. Every cart line is checked against kitchen policy rules that decide whether to order, ask a person, or stop; approvals are Ed25519-signed in a hash-chained audit trail.",
    contribution: "Built as part of a hackathon team.",
    stack: ["Python", "TypeScript", "Next.js", "FastAPI", "Gemini", "MCP", "SQLite FTS5", "OpenTelemetry"],
    points: ["30/30 demo orders completed", "29/29 adversarial attacks refused", "Policy rules the agent cannot loosen itself"],
    links: {},
    visual: "aimo",
  },
];

/** Additional real-world software, shown as a compact index. */
export const moreProjects: Project[] = [
  {
    slug: "nopea",
    title: "Nopea — AI-guided parcel quotes",
    kicker: "Netlight hackathon · Team project",
    problem: "Shipping customers struggle to pick the right product, packaging and price, and support teams answer the same questions repeatedly.",
    solution:
      "A guided questionnaire whose AI fills an editable, re-priced order form. Company rules (restricted goods, Åland, prohibited items) always route to a human specialist console with analytics.",
    contribution: "Team project with the work divided evenly across the team.",
    stack: ["Next.js", "TypeScript", "Claude API", "Python"],
    links: { github: "https://github.com/msami936/Netlight-Mini-Hackathon" },
    visual: "nopea",
  },
  {
    slug: "gitops-todo",
    title: "GitOps Todo Platform on Kubernetes",
    kicker: "DevOps with Kubernetes · University of Helsinki",
    problem: "Ship a multi-service app to Kubernetes with separate staging and production environments, without manual deploys.",
    solution:
      "Three containerized services (app, backend, broadcaster) built by GitHub Actions, pushed to GHCR, and promoted by updating staging/production overlays in a separate GitOps config repository.",
    contribution: "Sole developer.",
    stack: ["Kubernetes", "Docker", "GitHub Actions", "GHCR", "Node.js", "PostgreSQL"],
    links: { github: "https://github.com/msami936/todo-app-code" },
    visual: "gitops",
  },
  {
    slug: "laravel-task-manager",
    title: "Laravel Task Manager",
    kicker: "Full-stack PHP application",
    problem: "Teams need to organize and prioritize tasks across projects with minimal friction.",
    solution:
      "Laravel 10 app with resource controllers, Eloquent relationships, validated requests and drag-and-drop reordering that persists task priority to MySQL.",
    contribution: "Sole developer.",
    stack: ["Laravel 10", "PHP", "MySQL", "Bootstrap 5"],
    links: { github: "https://github.com/msami936/laravel-task-manager" },
    visual: "tasks",
  },
  {
    slug: "npf-classifier",
    title: "New Particle Formation Classifier",
    kicker: "Kaggle competition · Team of three",
    problem: "Predict atmospheric new-particle-formation events from a small, high-dimensional sensor dataset.",
    solution:
      "Engineered coefficient-of-variation and group-aggregate features, tuned an ExtraTrees/XGBoost/Random Forest ensemble with Optuna (150 trials per model) tracked in MLflow, and calibrated with Platt scaling. Climbed from 49th public to 15th on the final private leaderboard (0.742).",
    contribution: "Feature engineering, model tuning and calibration within a team of three.",
    stack: ["Python", "scikit-learn", "XGBoost", "Optuna", "MLflow"],
    links: {},
    visual: "kaggle",
  },
  {
    slug: "exactflow",
    title: "ExactFlow",
    kicker: "Professional work · Construction & infrastructure",
    problem: "Construction projects run on scattered documents and manual workflow tracking.",
    solution: "Web components and responsive interfaces for a digital workflow and documentation platform.",
    contribution: "Built web components and responsive interfaces.",
    stack: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
    links: {},
    visual: "exactflow",
  },
  {
    slug: "mr-singh-pos",
    title: "Mr. Singh POS",
    kicker: "Professional work · Retail & restaurant",
    problem: "A point-of-sale system has to process transactions in real time without slowing down at peak hours.",
    solution: "Developed POS features for real-time transactions and optimized database queries for performance.",
    contribution: "Feature development and query optimization.",
    stack: ["React", "PHP", "Laravel", "MySQL"],
    links: {},
    visual: "pos",
  },
];

export type Role = {
  title: string;
  company: string;
  type: string;
  period: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    title: "Master's Thesis Researcher — AI Agents for Software Engineering",
    company: "University of Helsinki · Empirical Software Engineering Group",
    type: "Research",
    period: "Aug 2026 — Dec 2026",
    summary: "Part of the group's ELFMo and Futures of Software Work initiatives.",
    bullets: [
      "Building and benchmarking multi-agent coding workflows comparing centralized and peer-to-peer coordination on SWE-bench Lite.",
      "Hosting a 24B-parameter model locally on CSC's Roihu supercomputer.",
      "Designing experiments for reproducible evaluation on shared HPC infrastructure, so architectures compare on equal terms.",
    ],
    stack: ["Python", "LLM agents", "HPC", "Linux"],
  },
  {
    title: "Full Stack Developer",
    company: "Softerio Solutions",
    type: "Full-time · Hybrid",
    period: "Nov 2024 — Aug 2025",
    summary: "Owned features end to end on production web applications.",
    bullets: [
      "Designed, built and shipped full-stack web applications in Python and React, from requirements through deployment and post-release support.",
      "Implemented secure RESTful APIs with JWT authentication on MySQL and MongoDB backends.",
      "Drove sprint planning and daily stand-ups in an agile team, improving delivery predictability.",
    ],
    stack: ["Python", "React", "REST", "JWT", "MySQL", "MongoDB"],
  },
  {
    title: "Associate Software Engineer",
    company: "BlackWolf Solution",
    type: "Full-time · Hybrid",
    period: "Mar 2024 — Oct 2024",
    summary: "Client-facing MERN and Laravel applications across concurrent projects.",
    bullets: [
      "Owned feature development on client-facing MERN and Laravel/PHP applications, from implementation through code review and release.",
      "Resolved technical issues and optimized performance across several concurrent client projects.",
      "Raised delivery quality through active code reviews and cross-team collaboration.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Laravel", "PHP"],
  },
  {
    title: "Software Engineer Intern",
    company: "Punjab Information Technology Board (PITB)",
    type: "Full-time · On-site",
    period: "Sep 2023 — Feb 2024",
    summary: "Government web applications.",
    bullets: [
      "Built and shipped features for government web applications using the MERN stack and PHP/Laravel.",
      "Improved reliability by troubleshooting production issues.",
    ],
    stack: ["MERN", "PHP", "Laravel"],
  },
];

export const education = [
  {
    degree: "MSc, Computer Science",
    school: "University of Helsinki",
    period: "Aug 2025 — Dec 2026 (expected)",
    detail: "Average grade 4.57 / 5.00 · Software Engineering track: scalable systems, MLOps and AI/ML integration",
    coursework: [
      "Software Architecture",
      "DevOps with Kubernetes",
      "Engineering of Machine Learning Systems",
      "Introduction to Machine Learning",
      "Big Data Platforms",
      "Data Warehousing & BI",
    ],
  },
  {
    degree: "BSc, Computer Science",
    school: "Government College University Faisalabad",
    period: "Sep 2019 — Aug 2023",
    detail: "CGPA 3.58 / 4.00",
    coursework: [],
  },
];

export const research = {
  thesis: {
    title: "Coordination architectures for multi-agent LLM coding systems",
    group: "Empirical Software Engineering Group, University of Helsinki",
    initiatives: ["ELFMo — Engineering Large Foundational Models for Enterprise Integration", "Futures of Software Work"],
    status: "Aug 2026 — December 2026",
    question:
      "When several LLM agents collaborate on a real software issue, does a central orchestrator or peer-to-peer coordination produce better outcomes, under equal compute?",
    method: [
      { label: "Benchmark", value: "SWE-bench Lite" },
      { label: "Model", value: "24B-parameter, locally hosted" },
      { label: "Compute", value: "CSC Roihu supercomputer" },
      { label: "Design", value: "Reproducible runs on shared HPC" },
    ],
  },
  themes: [
    { title: "Multi-agent coordination", body: "Centralized orchestration versus peer-to-peer collaboration between LLM agents." },
    { title: "LLM-based code generation", body: "Agents that read, edit and test real repositories to resolve issues." },
    { title: "Retrieval-Augmented Generation", body: "ANN indexing, adaptive retrieval depth and knowledge freshness." },
    { title: "Evaluation of AI systems", body: "Benchmarks, reproducibility and fair comparison on shared infrastructure." },
  ],
  // Add entries as they become public: { title, venue, year, href, type: "Paper" | "Report" | "Talk" }
  publications: [] as { title: string; venue: string; year: string; href?: string; type: string }[],
};

export const hackathons = [
  {
    event: "Junction 2026",
    project: "AimoAssist",
    detail: "Guarded AI ordering agent for Valio Aimo. 30/30 demo orders, 29/29 adversarial cases refused.",
    href: undefined,
  },
  {
    event: "Netlight Hackathon",
    project: "Nopea",
    detail: "AI-guided parcel quotes with human hand-off for a shipping customer-service case.",
    href: undefined,
  },
  {
    event: "Kaggle · Intro to ML",
    project: "NPF Event Classifier",
    detail: "Ensemble classifier placed 15th on the final private leaderboard, up from 49th public.",
    href: undefined as string | undefined,
  },
];

export const certifications = [
  { name: "DevOps with Kubernetes", issuer: "University of Helsinki", date: "Jul 2026" },
  { name: "DevOps with Docker: Security and Optimization", issuer: "University of Helsinki", date: "Jan 2026" },
  { name: "DevOps with Docker: Docker Compose", issuer: "University of Helsinki", date: "Dec 2025" },
  { name: "DevOps with Docker: Docker Basics", issuer: "University of Helsinki", date: "Dec 2025" },
  { name: "MERN Stack: Full Stack Web Development", issuer: "Ideoversity", date: "Feb 2023" },
];

// TODO: replace each `body` with a sentence about what you actually did in the role.
export const community = [
  { role: "Student Ambassador", org: "University of Helsinki", body: "Representing the University of Helsinki to prospective students." },
  { role: "Student Tutor", org: "University of Helsinki", body: "Supporting incoming students as they start their studies in Helsinki." },
  { role: "TKO-äly Member", org: "TKO-äly ry", body: "Member of TKO-äly, the student organization for computer science students at the University of Helsinki." },
]

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];
