// Sources: employment per the owner's confirmed instructions (Dec 2026); projects and skills
// per the public repositories (agenttrace-ai, StaySphere, Genomic ML). Employment claims are
// deliberately limited to what the owner confirmed.

export const profile = {
  name: "Mantra Mehta",
  role: "Software Engineer",
  location: "Los Angeles, CA",
  email: "mehtamantra31@gmail.com",
  github: "https://github.com/mantramehta",
  linkedin: "https://www.linkedin.com/in/mantra-mehta/",
  photo: { src: "/mantra-mehta.webp", width: 640, height: 640 },
  lede:
    "Software engineer with 3+ years across backend, full-stack and AI-enabled SaaS. I work on the parts that have to be right: APIs, data models, validation, and the checks that show whether a feature behaves.",
  about: [
    "I’m a software engineer in Los Angeles. Most of my work sits behind the interface: services, data models and the rules that keep them correct.",
    "At Freshworks I worked on Python and FastAPI services, Elasticsearch-based search and data-processing workflows. At Treevah I work on Node.js, React and PostgreSQL features, including an Azure OpenAI document-summarization workflow.",
    "With AI features, I care most about the engineering around the model: strict schemas, server-side validation, failures that are reported honestly, and evaluations that check what the system did rather than how its answer sounds. AgentTrace is the fullest version of that idea so far.",
  ],
};

export const education = {
  degree: "M.S. Computer Science",
  school: "California State University, Dominguez Hills",
  place: "Carson, CA",
  period: "Jan 2023 – Dec 2025",
  gpa: "3.89 / 4.00",
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Treevah LLC",
    role: "Software Engineer Intern",
    period: "Mar 2026 – Present",
    location: "Remote, USA",
    current: true,
    bullets: [
      "Integrated Azure OpenAI document summarization with the application’s APIs and React UI, including asynchronous processing states and 2-second status polling.",
      "Delivered a full-stack Link Item feature across PostgreSQL, Sequelize, REST APIs and React, so validated web links are organized and previewed alongside uploaded files.",
      "Implement server-side subscription limits for workspace creation and template adoption, combining ownership checks, standardized API errors and client-side entitlement controls.",
      "Integrate public-template APIs with shared workspace views, and build isolated React/Redux temporary workspace state that keeps in-session edits without changing persisted user data.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Sequelize", "React", "Redux", "Azure OpenAI"],
  },
  {
    company: "Freshworks",
    role: "Software Engineer",
    period: "Aug 2020 – Dec 2022",
    location: "India",
    bullets: [
      "Built Python and FastAPI backend services with REST APIs, PostgreSQL and Redis, including API contract definitions and request handling.",
      "Built Elasticsearch-based search and Python data-processing workflows for document discovery and recommendation APIs.",
      "Deployed Dockerized backend services on AWS EC2, S3 and RDS.",
      "Wrote automated tests, worked with CI/CD pipelines, and debugged production issues.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Elasticsearch", "Docker", "AWS"],
  },
];

/** Concise and evidence-led: each row names where the tools were actually used. */
export const skills: { area: string; tools: string; usedIn: string }[] = [
  {
    area: "Backend & APIs",
    tools: "FastAPI, Node.js, Express, REST API design, SQLAlchemy, Alembic, Pydantic",
    usedIn: "AgentTrace, StaySphere, Treevah, Freshworks",
  },
  {
    area: "Data",
    tools: "PostgreSQL, MongoDB, Redis, Elasticsearch",
    usedIn: "AgentTrace, StaySphere, Treevah, Freshworks",
  },
  {
    area: "Applied AI",
    tools: "AI agents and tool calling, RAG and embeddings (Voyage AI), LLM evaluation, agent tracing and regression testing, Anthropic API, Azure OpenAI, Gemini API, structured outputs",
    usedIn: "AgentTrace, StaySphere, Treevah",
  },
  {
    area: "Machine learning",
    tools: "scikit-learn, XGBoost, pandas, NumPy",
    usedIn: "Genomic ML research",
  },
  {
    area: "Frontend",
    tools: "React, TypeScript, Redux, React Router, Vite, Tailwind CSS",
    usedIn: "AgentTrace, StaySphere, Treevah",
  },
  {
    area: "Testing & delivery",
    tools: "pytest, Vitest, node:test, GitHub Actions, Docker, AWS (EC2, S3, RDS), Render",
    usedIn: "AgentTrace, StaySphere, Freshworks (AWS, Docker)",
  },
  {
    area: "Languages",
    tools: "Python, TypeScript, JavaScript, SQL, Java, C",
    usedIn: "",
  },
];
