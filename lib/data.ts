
export const personalInfo = {
  name: "Muhammed Suhaib",
  title: "AI/ML Engineer & Full-Stack Architect | Production Infrastructure Specialist",
  tagline: "Architecting scalable ML systems and high-throughput data pipelines for enterprise production environments.",
  location: "Chennai, Tamil Nadu",
  phone: "+91 9150448003",
  email: "suhaib.palli@gmail.com",
  github: "https://github.com/suhaibpalli",
  linkedin: "https://linkedin.com/in/muhammed-suhaib-07682b150",
  portfolio: "https://suhaibport.netlify.app",
};

export const bio = {
  short:
    "Production ML and MLOps engineer specializing in the deployment of high-availability SaaS platforms and real-time inference pipelines within cloud-native environments.",
  long: "I architect end-to-end machine learning infrastructure and full-stack systems designed for stability and scale. My expertise lies in transforming complex research and data requirements into robust, production-ready microservices. From B2B marketplace synchronization to HIPAA-compliant telehealth platforms, I focus on engineering precision, system reliability, and measurable operational impact.",
};

export const skills = {
  languages: [
    { name: "Python", label: "Python", icon: "PY" },
    { name: "JavaScript", label: "JavaScript", icon: "JS" },
    { name: "TypeScript", label: "TypeScript", icon: "TS" },
    { name: "C++", label: "C++", icon: "C+" },
    { name: "Java", label: "Java", icon: "JV" },
    { name: "SQL", label: "SQL", icon: "SQL" },
  ],

  webFrameworks: [
    { name: "FastAPI", label: "FastAPI", icon: "FA" },
    { name: "Django", label: "Django", icon: "DJ" },
    { name: "Next.js", label: "Next.js", icon: "NX" },
    { name: "React", label: "React", icon: "RE" },
    { name: "REST APIs", label: "REST APIs", icon: "API" },
    { name: "WebSockets", label: "WebSockets", icon: "WS" },
    { name: "LiveKit", label: "LiveKit", icon: "LK" },
  ],

  mlFrameworks: [
    { name: "TensorFlow", label: "TensorFlow", icon: "TF" },
    { name: "PyTorch", label: "PyTorch", icon: "PT" },
    { name: "scikit-learn", label: "scikit-learn", icon: "SL" },
    { name: "XGBoost", label: "XGBoost", icon: "XG" },
    { name: "LangChain", label: "LangChain", icon: "LC" },
    { name: "LLM APIs", label: "LLM APIs", icon: "AI" },
  ],

  dataEngineering: [
    { name: "Kafka", label: "Apache Kafka", icon: "KF" },
    { name: "Apache Beam", label: "Apache Beam", icon: "BM" },
    { name: "Google Dataflow", label: "Google Dataflow", icon: "DF" },
    { name: "BigQuery", label: "Google BigQuery", icon: "BQ" },
    { name: "Protobuf", label: "Protocol Buffers", icon: "PB" },
    { name: "Redis Streams", label: "Redis Streams", icon: "RS" },
  ],

  cloudDevOps: [
    { name: "GCP", label: "Google Cloud Platform", icon: "GC" },
    { name: "Docker", label: "Docker", icon: "DK" },
    { name: "CI/CD", label: "CI/CD Pipelines", icon: "CD" },
    { name: "Cloud Run", label: "Google Cloud Run", icon: "CR" },
    { name: "Nginx", label: "Nginx", icon: "NG" },
    { name: "Linux", label: "Linux Systems", icon: "LX" },
  ],

  databases: [
    { name: "PostgreSQL", label: "PostgreSQL", icon: "PG" },
    { name: "MongoDB", label: "MongoDB", icon: "MG" },
    { name: "Redis", label: "Redis", icon: "RD" },
    { name: "Pinecone", label: "Pinecone Vector DB", icon: "PC" },
  ],

  essentials: [
    { name: "Git", label: "Git Version Control", icon: "GT" },
    { name: "Technical Specs", label: "Technical Documentation", icon: "DOC" },
    { name: "Agile", label: "Agile Methodology", icon: "AG" },
  ],
};

export const experience = [
  {
    company: "DELQ Solutions",
    role: "Full Stack AI Engineer",
    type: "Full-time",
    location: "Chennai, India",
    period: "08/2024 – Present",
    highlights: [
      "Architecting and deploying scalable full-stack infrastructures for enterprise AI applications.",
      "Engineered real-time data ingestion pipelines using Apache Beam and Kafka, processing 1M+ transactions daily.",
      "Developed high-throughput AI/ML inference microservices integrated with FastAPI and asynchronous streaming.",
      "Lead architect for the mwpuae.ae B2B marketplace, synchronizing regional supplier networks with global distribution.",
      "Implemented containerized orchestration using Docker and GCP Cloud Run for environment-agnostic deployment.",
      "Authored comprehensive technical specifications and architectural blueprints for cross-functional engineering teams.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Django",
      "Next.js",
      "Kafka",
      "Apache Beam",
      "BigQuery",
      "Docker",
      "GCP",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    company: "Amromed Solutions Pvt. Ltd.",
    role: "Python Developer",
    type: "Full-time",
    location: "Chennai, India",
    period: "01/2025 – 12/2025",
    highlights: [
      "Engineered a lead monetization and CRM ecosystem achieving 50% operational margins through automated lead scoring.",
      "Developed an LLM-based clinical scribe system, automating 40% of documentation workflows for healthcare providers.",
      "Architected a HIPAA-compliant telehealth infrastructure utilizing WebRTC and LiveKit for real-time video streaming.",
      "Designed an AI-powered dynamic form generation engine, reducing administrative setup time by 85%.",
      "Implemented EDI 837P claims processing architecture, reducing insurance rejection rates by 25%.",
      "Built predictive models for revenue forecasting and denial management with 92% validated accuracy.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Django",
      "WebRTC",
      "LiveKit",
      "PostgreSQL",
      "Redis",
      "Docker",
      "LLM APIs",
      "TensorFlow",
      "scikit-learn",
    ],
  },
];

// --- FIXED PROJECT ICONS BELOW ---
export const projects = [
  {
    title: "Telehealth Infrastructure Platform",
    description:
      "High-availability telehealth infrastructure utilizing WebRTC and LiveKit to support 200+ daily concurrent clinical sessions with sub-500ms latency and HIPAA-compliant data handling.",
    tech: ["FastAPI", "WebSockets", "LiveKit", "PostgreSQL", "Redis", "NextJS"],
    icon: "video",
    impact: "200+ Daily Sessions",
    category: "Healthcare",
  },
  {
    title: "AI-Powered Schema Generator",
    description:
      "Intelligent form generation engine using LLMs to suggest context-aware field schemas, reducing administrative configuration time from 120 minutes to 15 minutes per instance.",
    tech: ["React", "FastAPI", "OpenAI API", "PostgreSQL"],
    icon: "form",
    impact: "85% Setup Efficiency",
    category: "AI/ML",
  },
  {
    title: "Autonomous Invoice Management",
    description:
      "Automated financial reminder system utilizing Google Gemini for intelligent communication workflows, achieving an 85% response rate through contextually-aware notification logic.",
    tech: ["FastAPI", "Google Gemini AI", "WebSockets", "Python"],
    icon: "invoice",
    impact: "85% Response Rate",
    category: "FinTech",
  },
  {
    title: "High-Throughput Stock Pipeline",
    description:
      "Real-time market data ingestion pipeline leveraging Kafka and FastAPI for sub-100ms prediction latency and high-frequency data processing during peak volatility.",
    tech: ["FastAPI", "Kafka", "Docker", "Redis", "TensorFlow"],
    icon: "stock",
    impact: "<100ms Latency",
    category: "Real-time",
  },
  {
    title: "LMS Contextual AI Agent",
    description:
      "RAG-powered conversational agent integrated into Learning Management Systems, providing verified, context-aware technical assistance to over 500+ concurrent users.",
    tech: ["NLP", "FastAPI", "LangChain", "RAG", "React"],
    icon: "robot",
    impact: "500+ Active Users",
    category: "EdTech",
  },
  {
    title: "Predictive Denial Management",
    description:
      "End-to-end MLOps pipeline for predicting customer churn and insurance denials with 92% accuracy, integrated into automated retention and recovery workflows.",
    tech: ["XGBoost", "TensorFlow", "FastAPI", "Docker", "MLOps"],
    icon: "prediction",
    impact: "92% Prediction Accuracy",
    category: "AI/ML",
  },
  {
    title: "Transactional Association Engine",
    description:
      "Applied association rule mining via Apriori algorithm on 50,000+ transaction records to identify actionable cross-sell opportunities and optimized inventory placement.",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn"],
    icon: "cart",
    impact: "200+ Association Rules",
    category: "Data Mining",
  },
  {
    title: "Real-time Edge Detection",
    description:
      "Low-latency object detection system utilizing YOLOv8 and PyTorch, achieving a consistent 30fps throughput on edge-compatible inference environments.",
    tech: ["YOLO", "PyTorch", "OpenCV", "FastAPI", "Colab"],
    icon: "eye",
    impact: "Consistent 30fps Edge Inference",
    category: "Computer Vision",
  },
  {
    title: "Distributed Grocery Marketplace",
    description:
      "Cloud-native full-stack commerce platform featuring real-time inventory synchronization and automated failover, maintaining 99.9% uptime during high-concurrency periods.",
    tech: ["MongoDB", "Express JS", "Angular", "Node JS"],
    icon: "shopping",
    impact: "99.9% Uptime",
    category: "Full-Stack",
  },
];

export const education = {
  degree: "Bachelor of Engineering (B.E.) — Computer Science",
  institution: "Meenakshi College of Engineering, Chennai",
  gpa: "8.6/10",
  period: "2021 – 2025",
};

export const certifications = [
  {
    title: "Artificial Intelligence and Machine Learning",
    issuer: "IBM",
    year: "2024",
    icon: "🧠",
  },
  {
    title: "Web Development Certificate",
    issuer: "AspiraSys",
    year: "2023",
    icon: "💻",
  },
  {
    title: "MERN Stack Development",
    issuer: "Nerded",
    year: "2024",
    icon: "⚛️",
  },
  {
    title: "The Complete Introduction to C++ Programming",
    issuer: "Udemy",
    year: "2023",
    icon: "⚙️",
  },
];

// Purged legacy exports (whyChooseMe, techFacts, awards) to maintain architectural tone.


