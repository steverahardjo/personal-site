/**
 * Site-wide facts, in one place.
 *
 * Pages render from this, and TuiCli serialises it to JSON so the terminal
 * look can answer commands like `my profile` / `my projects` without a
 * server. Keep it plain data: no JSX, no Astro imports.
 */

export interface ProjectEntry {
  /** Page slug under /projects/, e.g. "gitaegis". */
  slug: string;
  title: string;
  desc: string;
  tags: string[];
  /** Internal page, or null when the project only lives off-site. */
  href: string | null;
  /** Extra names the CLI should accept for `my open <name>`. */
  aliases?: string[];
}

export interface StackGroup {
  id: string;
  label: string;
  summary: string;
  items: string[];
}

export const profile = {
  name: "Steve Jevon Rahardjo",
  user: "steve",
  host: "sjrah",
  role: "Backend Engineer / Data",
  location: "Indonesia",
  timeZone: "Asia/Jakarta",
  timeZoneLabel: "WIB (UTC+7)",
  education: "B.CompSci (Data Science), Monash University Malaysia",
  focus: "Backend & AI Systems",
  status: "sleep deprived",
  blurb:
    "CS graduate in Data Science from Monash University. Building backend systems, AI tools, and data pipelines with Python, Go, and TypeScript.",
  goal: "Ship scalable products with clean engineering.",
  email: "steve.jevon.r@gmail.com",
  github: "https://github.com/steverahardjo",
  linkedin: "https://linkedin.com/in/steve-jevon-rahardjo",
  resume: "/resume.pdf",
} as const;

export const stack: StackGroup[] = [
  {
    id: "languages",
    label: "Languages",
    summary: "Core languages",
    items: ["Python", "Java", "Go", "SQL", "R", "TypeScript"],
  },
  {
    id: "aiml",
    label: "AI/ML",
    summary: "ML & retrieval",
    items: ["LLMs", "RAG", "Google ADK", "Hugging Face", "Scikit-Learn", "XGBoost"],
  },
  {
    id: "data-tools",
    label: "Data Tools",
    summary: "Streaming & analytics",
    items: ["PySpark", "Kafka", "MongoDB", "QdrantDB", "Pandas", "Matplotlib"],
  },
  {
    id: "dev-tools",
    label: "Dev Tools",
    summary: "Build & delivery",
    items: ["Git", "Docker", "GitHub Actions", "Flask", "BeautifulSoup"],
  },
];

export const projects: ProjectEntry[] = [
  {
    slug: "patent-analyzer",
    title: "Patent Analyzer",
    desc: "Full-stack patent analysis platform using TRIZ40, LLM classification, RAG chatbot with Qdrant and Cohere reranking.",
    tags: ["Python", "Django", "QdrantDB", "RAG"],
    href: "/projects/patent-analyzer/",
    aliases: ["patent", "patents", "triz", "patent analyzer"],
  },
  {
    slug: "gitaegis",
    title: "GitAegis",
    desc: "Go CLI security engine detecting secrets via Shannon entropy and Tree-sitter AST parsing. CI/CD ready.",
    tags: ["Go", "Cobra", "Tree-sitter", "Security"],
    href: "/projects/gitaegis/",
    aliases: ["aegis", "git aegis", "secrets", "security"],
  },
  {
    slug: "expense-tracker",
    title: "Deneb",
    desc: "Full-stack personal finance tracker with Google ADK multi-agent backend, Telegram bot, and Tauri/Svelte mobile app.",
    tags: ["Python", "Google ADK", "Svelte 5", "Tauri 2"],
    href: "/projects/expense-tracker/",
    aliases: ["deneb", "expense", "expense tracker", "finance", "money"],
  },
  {
    slug: "iot-pipeline",
    title: "Big Data IoT Pipeline",
    desc: "Real-time data ingestion with Kafka and PySpark. Custom UDFs for anomaly detection on IoT streams.",
    tags: ["PySpark", "Kafka", "MongoDB", "Matplotlib"],
    href: "/projects/iot-pipeline/",
    aliases: ["iot", "iot pipeline", "big data", "pipeline", "kafka", "spark"],
  },
  {
    slug: "skilltune",
    title: "Skilltune",
    desc: "Browser extension powered by a Langchain-based agentic system that tailors your resume to a job posting.",
    tags: ["Opencode", "Python", "JavaScript", "Langchain", "DeepSeek"],
    href: "/projects/skilltune/",
    aliases: ["skill tune", "skill", "resume", "extension"],
  },
  {
    slug: "dsh-usage",
    title: "DSH-Usage",
    desc: "Deepseek Harness compatible plugin that gives a detailed overview of agent token usage inside the harness. Published on npm.",
    tags: ["TypeScript", "Node"],
    href: null,
    aliases: ["dsh", "dsh usage", "deepseek", "usage", "npm", "plugin"],
  },
];

export const navItems = [
  { id: "home", href: "/", label: "Home" },
  { id: "about", href: "/about/", label: "About" },
  { id: "projects", href: "/projects/", label: "Projects" },
  { id: "writing", href: "/writing/", label: "Writing" },
];
