// lib/data.ts

export const personalInfo = {
  name: "Muhammed Suhaib",
  title: "Full-Stack AI/ML Engineer & Systems Architect",
  tagline: "Building production ML infrastructure, real-time pipelines, and scalable SaaS systems end-to-end.",
  location: "Chennai, Tamil Nadu, IN",
  phone: "+91 91504 48003",
  email: "suhaib.palli@gmail.com",
  github: "https://github.com/suhaibpalli",
  linkedin: "https://linkedin.com/in/muhammed-suhaib-07682b150",
  portfolio: "https://suhaiblabs.info",
};

export const bio = {
  short:
    "Production ML and MLOps engineer specializing in the deployment of high-availability SaaS platforms and real-time inference pipelines within cloud-native environments.",
  long: "I architect end-to-end machine learning infrastructure and full-stack systems designed for stability and scale. My expertise lies in transforming complex research and data requirements into robust, production-ready microservices. From B2B marketplace synchronization to HIPAA-compliant telehealth platforms, I focus on engineering precision, system reliability, and measurable operational impact.",
};

export const education = {
  degree: "Bachelor of Engineering (B.E.) — Computer Science & Engineering",
  institution: "Meenakshi College of Engineering, Chennai",
  gpa: "8.6 / 10.0",
  period: "Oct 2021 – May 2025",
  highlights: [
    "Ranked in the top 10% of the department across all semesters.",
    "Relevant coursework: Advanced DSA, Machine Learning, Distributed Systems, Cloud Computing, DBMS.",
    "Selected as judge for college-level technical symposiums (Oct 2025).",
  ],
};

export const experience = [
  {
    company: "DELQ Solutions",
    role: "Full Stack AI Engineer — Systems Architect",
    type: "Full-time",
    location: "Chennai, India",
    period: "Jan 2025 – Present",
    highlights: [
      "Lead architect for a live B2B/B2C marketplace platform connecting Middle Eastern suppliers with global buyers; owned the full technical stack (PostgreSQL, Django/FastAPI, Next.js).",
      "Built event-driven streaming pipelines (Kafka + Apache Beam) processing 1M+ records/day for real-time analytics and model scoring.",
      "Integrated LLM-based RAG pipelines into production workflows; improved inference response time via caching and system-level optimizations.",
      "Implemented CI/CD workflows via GitHub Actions and Cloud Build for containerized deployments on GCP.",
      "Developed revenue forecasting models using Reversal LSTM (RevLSTM) with structured validation for continuous performance monitoring.",
    ],
    tech: ["Python", "FastAPI", "Django", "Next.js", "Kafka", "Apache Beam", "BigQuery", "Docker", "GCP", "PostgreSQL", "Redis"],
  },
  {
    company: "DELQ Solutions",
    role: "Software Engineering Consultant",
    type: "Part-time",
    location: "Chennai, India",
    period: "Aug 2024 – Dec 2024",
    highlights: [
      "Engineered Kafka + Apache Beam streaming pipelines processing 500K+ events/day for real-time model scoring and BigQuery ingestion.",
      "Built and containerized microservices on GCP supporting high-throughput API workloads with JWT auth and secure API gateways.",
      "Delivered predictive analytics frameworks with automated A/B testing pipelines for continuous model validation.",
    ],
    tech: ["Python", "Kafka", "Apache Beam", "GCP", "Docker", "BigQuery", "FastAPI", "JWT"],
  },
];

export const projects = [
  {
    title: "Healthcare SaaS & AI Telehealth Platform",
    description:
      "Full HIPAA-aligned clinical infrastructure: CRM achieving 50% revenue improvement, WebRTC/LiveKit video platform supporting 200+ daily therapy sessions at sub-100ms latency, and an NLP pipeline summarizing 1,000+ weekly session recordings.",
    tech: ["Python", "Django", "LiveKit", "WebRTC", "Apache Beam", "LangChain", "PostgreSQL", "Redis"],
    impact: "75% Reduction in Documentation Time",
    category: "Healthcare SaaS",
    github: "https://github.com/suhaibpalli",
    link: null,
  },
  {
    title: "B2B/B2C Marketplace — Middle East Supplier Platform",
    description:
      "Lead architect for a live Middle Eastern supplier marketplace. Full-stack ownership: database schema design, Django/FastAPI backend, Next.js frontend, event-driven Kafka pipelines, and GCP containerized deployment.",
    tech: ["Django", "FastAPI", "Next.js", "Kafka", "Apache Beam", "PostgreSQL", "Redis", "GCP", "Docker"],
    impact: "1M+ Records Processed Daily",
    category: "B2B Commerce",
    github: "https://github.com/suhaibpalli",
    link: null,
  },
  {
    title: "LLM Clinical Form Generator",
    description:
      "Intelligent form schema generator using LLM APIs to produce context-aware clinical forms from natural language input, reducing administrative configuration time from 2 hours to 15 minutes per instance.",
    tech: ["FastAPI", "LangChain", "OpenAI API", "PostgreSQL", "React"],
    impact: "87% Setup Time Reduction",
    category: "AI / Healthcare",
    github: "https://github.com/suhaibpalli",
    link: null,
  },
  {
    title: "EDI 837P Claims Processing Pipeline",
    description:
      "Apache Beam pipeline for parsing and validating EDI 837P insurance claims, reducing rejection rates by 40% and eliminating a significant portion of manual rework for clinical billing teams.",
    tech: ["Python", "Apache Beam", "PostgreSQL", "FastAPI", "Google Dataflow"],
    impact: "40% Rejection Rate Reduction",
    category: "FinTech / Healthcare",
    github: "https://github.com/suhaibpalli",
    link: null,
  },
  {
    title: "Predictive Revenue & Denial Management",
    description:
      "End-to-end MLOps pipeline for predicting insurance denials and revenue churn using Reversal LSTM and XGBoost, integrated into automated retention and recovery workflows.",
    tech: ["TensorFlow", "XGBoost", "FastAPI", "Docker", "scikit-learn", "MLOps"],
    impact: "92% Prediction Accuracy",
    category: "AI/ML",
    github: "https://github.com/suhaibpalli",
    link: null,
  },
  {
    title: "Market Basket Association Engine",
    description:
      "Applied Apriori algorithm to 50K+ customer transactions, generating 200+ high-confidence association rules adopted by a marketing team for cross-sell, product bundling, and inventory optimization.",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn", "Apriori"],
    impact: "200+ Actionable Association Rules",
    category: "Data Mining",
    github: "https://github.com/suhaibpalli",
    link: null,
  },
  {
    title: "Pharmaceutical Inventory & Sales System",
    description:
      "Custom Django MVT application for enterprise-level pharmaceutical inventory management. Includes real-time stock tracking via optimized SQL, automated sales reporting dashboards, and secure RBAC-controlled B2B ordering workflows.",
    tech: ["Python", "Django", "PostgreSQL", "JavaScript", "Tailwind CSS", "Redis"],
    impact: "Real-time Stock Accuracy",
    category: "Full-Stack Development",
    github: "https://github.com/suhaibpalli",
    link: null,
  },
];

export const skills = {
  languages: [
    { name: "Python",          icon: "PY" },
    { name: "TypeScript",      icon: "TS" },
    { name: "JavaScript",      icon: "JS" },
    { name: "SQL",             icon: "SQL" },
    { name: "C++",             icon: "C+" },
    { name: "Java",            icon: "JV" },
  ],
  backend: [
    { name: "FastAPI",         icon: "FA" },
    { name: "Django",          icon: "DJ" },
    { name: "WebSockets",      icon: "WS" },
    { name: "Microservices",   icon: "MS" },
    { name: "REST APIs",       icon: "API" },
    { name: "System Design",   icon: "SD" },
  ],
  aiml: [
    { name: "LangChain",       icon: "LC" },
    { name: "RAG",             icon: "RAG" },
    { name: "TensorFlow",      icon: "TF" },
    { name: "PyTorch",         icon: "PT" },
    { name: "scikit-learn",    icon: "SL" },
    { name: "XGBoost",         icon: "XG" },
    { name: "YOLO",            icon: "YL" },
    { name: "Hugging Face",    icon: "HF" },
    { name: "LLM APIs",        icon: "AI" },
    { name: "A/B Testing",     icon: "AB" },
  ],
  dataEngineering: [
    { name: "Apache Kafka",    icon: "KF" },
    { name: "Apache Beam",     icon: "BM" },
    { name: "Google Dataflow", icon: "DF" },
    { name: "BigQuery",        icon: "BQ" },
    { name: "Redis Streams",   icon: "RS" },
    { name: "Protobuf",        icon: "PB" },
    { name: "NumPy",           icon: "NP" },
    { name: "Pandas",          icon: "PD" },
  ],
  cloudDevOps: [
    { name: "GCP",             icon: "GC" },
    { name: "Docker",          icon: "DK" },
    { name: "Kubernetes",      icon: "K8" },
    { name: "CI/CD",           icon: "CD" },
    { name: "Cloud Run",       icon: "CR" },
    { name: "Nginx",           icon: "NG" },
    { name: "Linux",           icon: "LX" },
  ],
  frontend: [
    { name: "Next.js",         icon: "NX" },
    { name: "React",           icon: "RE" },
    { name: "Tailwind CSS",    icon: "TW" },
    { name: "LiveKit SDK",     icon: "LK" },
    { name: "WebRTC",          icon: "RTC" },
  ],
  databases: [
    { name: "PostgreSQL",      icon: "PG" },
    { name: "MongoDB",         icon: "MG" },
    { name: "Redis",           icon: "RD" },
    { name: "Pinecone",        icon: "PC" },
  ],
};

export const certifications = [
  {
    title: "Artificial Intelligence and Machine Learning",
    issuer: "IBM",
    year: "2024",
  },
  {
    title: "MERN Stack Development",
    issuer: "Nerded",
    year: "2024",
  },
  {
    title: "Web Development Certificate",
    issuer: "AspiraSys",
    year: "2023",
  },
  {
    title: "Introduction to C++ Programming",
    issuer: "Udemy",
    year: "2023",
  },
];

export const awards = [
  {
    title: "Coding Excellence Award",
    event: "Inter-College Competition",
    institution: "Easwari College of Engineering",
    date: "Oct 2023",
  },
  {
    title: "Competitive Coding Recognition",
    event: "Technical Symposium",
    institution: "MSEC Chennai",
    date: "May 2023",
  },
];

export const volunteering = [
  {
    org: "IEEE Student Branch",
    role: "Webmaster",
    period: "Apr 2023 – May 2025",
    location: "Chennai, Tamil Nadu",
    highlights: [
      "Managed official branch website with 99%+ uptime for 500+ active members.",
      "Orchestrated digital branding for symposiums and workshops; digitized certification and event feedback workflows.",
      "Optimized site SEO and performance, increasing organic traffic.",
    ],
  },
];
