export const site = {
  name: "Aayush Joshi",
  url: "https://aayushjoshi.10xdevs.in",
  email: "joshiaayush1244@gmail.com",
  github: "https://github.com/aayushjoshi-12",
  linkedin: "https://www.linkedin.com/in/aayushjoshi1244",
  tagline: "I build AI agents, and the infrastructure that keeps them reliable.",
  description:
    "Aayush Joshi is an AI systems engineer in Kishangarh, India: agents, retrieval, MCP and the infrastructure that keeps them reliable.",
};

export type Shape = "circle" | "square" | "triangle";
export type Tone = "red" | "yellow" | "blue";

export type Flagship = {
  slug: string;
  n: string;
  title: string;
  status: string;
  summary: string;
  tags: string[];
  shape: Shape;
  tone: Tone;
  repo?: string;
};

export const flagships: Flagship[] = [
  {
    slug: "agent-stack",
    n: "01",
    title: "agent-stack",
    status: "Public",
    summary:
      "An agent runtime built from first principles: approvals with an auto mode, memory, subagents, context compaction, rewind and branching, chat search, and TUI, web and Telegram gateways.",
    tags: ["Python", "LangChain", "FastAPI", "Next.js", "750 tests"],
    shape: "circle",
    tone: "red",
    repo: "https://github.com/aayushjoshi-12/agent-stack",
  },
  {
    slug: "rag-pipeline",
    n: "02",
    title: "rag-pipeline",
    status: "Public · v0.1.0",
    summary:
      "A self-hostable RAG platform: upload documents, get cited answers, and see what every answer cost. Runs on Docker Compose or Kubernetes.",
    tags: ["FastAPI", "Celery", "Postgres + pgvector", "React", "1,500+ tests"],
    shape: "square",
    tone: "blue",
    repo: "https://github.com/aayushjoshi-12/rag-pipeline",
  },
  {
    slug: "docseek",
    n: "03",
    title: "docseek",
    status: "Private for now",
    summary:
      "An offline full-text search engine for text, code, PDF, DOCX and HTML: BM25 ranking, phrase, boolean and fuzzy queries, with a CLI and an MCP server.",
    tags: ["Python", "C++", "MCP", "253 tests"],
    shape: "triangle",
    tone: "yellow",
  },
];

export const smaller = [
  { name: "osint-agent", note: "A streaming LangGraph agent that drives open-source intelligence tools through one MCP server.", href: "https://github.com/aayushjoshi-12/osint-backend" },
  { name: "octo", note: "A LangChain agent that emits structured UI actions for a canvas over WebSockets.", href: "https://github.com/aayushjoshi-12/octo" },
  { name: "interviewer", note: "A mock-interview agent with resume parsing and streaming. Archived.", href: "https://github.com/aayushjoshi-12/interviewer" },
  { name: "surch", note: "A conversational web-search summariser on ChromaDB and Mistral-7B.", href: "https://github.com/aayushjoshi-12/surch" },
  { name: "finance-llm", note: "Auto-generated QA data and a QLoRA fine-tune of Mistral-7B, with a candid GPU-limits write-up.", href: "https://github.com/aayushjoshi-12/finance-llm" },
];

export const experience = [
  {
    role: "Software Consultant",
    org: "ThinkAct AI",
    when: "Jun 2026 – now",
    note: "New Jersey, USA (remote). Client engagement for Affiliated Monitoring.",
    body: "Developed a call-recording QA agent with semantic and exact-phrase search whose answers cite the transcripts, and co-developed the ingestion platform behind it. Engineered LLM compliance reports from alarm events with deterministic checks and PII scrubbing. Maintained and extended the team's Claude Code toolkit for Jira, Bitbucket and Confluence. Shipped a document-extraction service, a scoped API gateway and Nomad deployment tooling.",
  },
  {
    role: "Software Engineer Intern",
    org: "ThinkAct AI",
    when: "Apr 2025 – May 2026",
    note: "New Jersey, USA (remote). ThinkAct is part of the NVIDIA Inception program.",
    body: "Created a LangGraph loan agent so users can query their entire loan information from a chatbot. Led development of a multi-tenant RAG service on OpenSearch and pgvector with a Neo4j relationship layer. Designed a low-code/no-code platform for building agents. Co-developed mortgage agents and MCP servers, contributed to mortgage document processing, and implemented an RLHF pipeline with TRL.",
  },
  {
    role: "Machine Learning Intern",
    org: "The Social Purpose Trust",
    when: "Feb – Apr 2025",
    note: "",
    body: "Researched machine learning models for climate and solar-energy work, and developed SuryaCalc, a FastAPI solar-quote calculator and the core feature of the Surya Sangam portal.",
  },
  {
    role: "Technical Documentation Specialist Intern",
    org: "Pragadas Technologies",
    when: "Jul – Aug 2024",
    note: "",
    body: "Tailored 200+ resumes to Jobscan scores above 75%, and wrote Python scripts to automate the tailoring.",
  },
];

export const skills = {
  strong: [
    "Python", "FastAPI", "LangChain / LangGraph", "MCP", "RAG: OpenSearch, pgvector, Chroma",
    "Document parsing", "Celery, Postgres, Docker", "QLoRA", "LLM tracing and evals",
  ],
  working: ["Neo4j", "MongoDB", "TypeScript / React"],
};

export const hackathons = [
  {
    title: "Productathon AI 2025",
    where: "IIT Roorkee",
    result: "Spheron track winner",
    note: "Team of three: Aayush, Nirmit and Aryan.",
    photos: [
      { src: "/photos/roorkee-group.jpg", w: 1050, h: 1400, alt: "Four participants posing in front of the main building at IIT Roorkee" },
      { src: "/photos/roorkee-sign.jpg", w: 1050, h: 1400, alt: "Productathon AI signboard at E-Summit 2025, IIT Roorkee, 31 Jan to 2 Feb" },
    ],
  },
  {
    title: "Innerve X 2026",
    where: "AIT Pune",
    result: "Best Use of Vultr",
    note: "",
    photos: [
      { src: "/photos/pune-team.jpg", w: 1337, h: 1400, alt: "The team holding prize boxes on stage at Innerve X with an organiser" },
      { src: "/photos/pune-badge.jpg", w: 1400, h: 1050, alt: "Innerve X goodie bag, participant badge and a team card reading 10xdevs" },
    ],
  },
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Gurukula Kangri, Haridwar",
  when: "Nov 2022 – May 2026",
  cgpa: "CGPA 8.26",
};
