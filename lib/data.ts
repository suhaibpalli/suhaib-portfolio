export const personalInfo = {
  name: "Muhammed Suhaib",
  title: "AI/ML Engineer & Full-Stack Developer | Production ML Specialist",
  location: "Chennai, Tamil Nadu",
  phone: "+91 9150448003",
  email: "suhaib.palli@gmail.com",
  github: "https://github.com/suhaibpalli",
  linkedin: "https://linkedin.com/in/muhammed-suhaib-07682b150",
  portfolio: "https://suhaibport.netlify.app",
};

export const bio = {
  short:
    "Production ML and MLOps engineer with hands-on experience building end-to-end SaaS platforms, real-time data pipelines, and AI-powered applications. Skilled in FastAPI, Django, Kafka, Apache Beam, and GCP.",
  long:
    "I'm a production-focused ML engineer and full-stack developer specializing in real-time systems, intelligent models, and scalable cloud-native APIs. From architecting B2B marketplaces to building telehealth platforms with AI scribes, I turn complex problems into elegant, production-ready solutions. When I'm not teaching machines to learn, I'm debugging why they're being stubborn!",
  funFact:
    "I once spent 6 hours debugging a model that wasn't learning, only to discover I forgot to shuffle my training data. Now I have trust issues with random number generators! 😅",
};

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "C++", "Java", "SQL"],
  webFrameworks: [
    "FastAPI",
    "Django",
    "Next.js",
    "React",
    "REST APIs",
    "WebSockets",
    "LiveKit",
  ],
  mlFrameworks: [
    "TensorFlow",
    "PyTorch",
    "scikit-learn",
    "XGBoost",
    "LangChain",
    "OpenAI/Anthropic APIs",
  ],
  dataEngineering: [
    "Kafka",
    "Apache Beam",
    "Google Dataflow",
    "BigQuery",
    "Protobuf",
    "Redis Streams",
  ],
  cloudDevOps: [
    "Google Cloud Platform (GCP)",
    "Docker",
    "CI/CD",
    "Cloud Run",
    "Nginx",
    "Linux",
  ],
  databases: ["PostgreSQL", "MongoDB", "Redis", "Pinecone (Vector DB)"],
};

export const experience = [
  {
    company: "DELQ Solutions",
    role: "Full Stack AI Engineer (Full-time)",
    location: "Chennai, India",
    period: "08/2024 – Present",
    highlights: [
      "Architected and deployed full-stack solutions combining Django, FastAPI, Next.js/React, and GCP services",
      "Engineered real-time data pipelines using Apache Beam + Kafka processing 1M+ records daily",
      "Built AI/ML inference pipelines integrated into FastAPI microservices with streaming capabilities",
      "Led architecture design for mwpuae.ae B2B marketplace connecting Middle Eastern suppliers with global buyers",
      "Implemented containerized microservice deployments with Docker and optimized GCP cloud infrastructure",
      "Created comprehensive technical specifications and system design documentation",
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
    role: "Python Developer (Full-time)",
    location: "Chennai, India",
    period: "01/2025 – 12/2025",
    highlights: [
      "Built CRM & Lead Monetization system generating $8/lead with ~50% margin",
      "Developed AI Scribe Summarizer using LLMs, reducing clinical documentation time by 40%",
      "Engineered Telehealth Video Platform (Zoom-clone) using LiveKit supporting 200+ daily sessions",
      "Created AI-powered Form Builder reducing form creation time from 2 hours to 15 minutes",
      "Implemented EDI 837P Claims Parser reducing claim rejections by 25%",
      "Built ML models for revenue/denial prediction with 92% accuracy",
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

export const projects = [
  {
    title: "Telehealth Video Platform (Zoom Clone)",
    description:
      "Real-time video conferencing platform for healthcare consultations using LiveKit SDK. Supports 50+ concurrent sessions with integrated scheduling, recording, and AI-powered session summarization.",
    tech: ["Python", "FastAPI", "WebSockets", "LiveKit", "PostgreSQL", "Redis"],
    icon: "🎥",
    impact: "200+ daily therapy sessions",
    link: "#",
  },
  {
    title: "ShipStream: Reverse Auction Logistics Marketplace",
    description:
      "Complete marketplace architecture connecting shippers with transporters via competitive bidding. Real-time bidding engine using WebSockets, GPS tracking, and payment escrow.",
    tech: ["Django", "FastAPI", "Next.js", "PostgreSQL", "Redis", "WebSockets"],
    icon: "🚚",
    impact: "Designed to handle 50K jobs/month",
    link: "#",
  },
  {
    title: "AI-powered Form Builder",
    description:
      "Drag-and-drop form creator with AI-suggested field labels and validation rules. Outputs JSON schema and integrates with backend workflows.",
    tech: ["React", "FastAPI", "OpenAI API", "PostgreSQL"],
    icon: "📝",
    impact: "Reduced form creation time from 2 hours to 15 minutes",
    link: "#",
  },
  {
    title: "Real-time Stock Price Tracker",
    description:
      "Migrated Flask to FastAPI with Kafka streaming integration for live price ingestion and ML prediction serving.",
    tech: ["FastAPI", "Kafka", "Docker", "Redis", "TensorFlow"],
    icon: "📈",
    impact: "Real-time predictions with <100ms latency",
    link: "#",
  },
  {
    title: "MLOps - Churn/Denial Prediction",
    description:
      "Complete ML pipeline from feature engineering to packaged REST API. XGBoost/TensorFlow models with automated retraining.",
    tech: ["XGBoost", "TensorFlow", "FastAPI", "Docker", "MLOps"],
    icon: "🤖",
    impact: "92% prediction accuracy",
    link: "#",
  },
  {
    title: "Market Basket Analysis",
    description:
      "Applied Apriori algorithm to 50K+ transactions, generating 200+ high-confidence association rules for cross-sell optimization.",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn"],
    icon: "🛒",
    impact: "Insights adopted by marketing team",
    link: "#",
  },
  {
    title: "YOLO Object Detection Demo",
    description:
      "Trained YOLO model on Google Colab with live webcam inference integration for real-time object detection.",
    tech: ["YOLO", "PyTorch", "OpenCV", "FastAPI", "Colab"],
    icon: "👁️",
    impact: "Real-time detection at 30fps",
    link: "#",
  },
  {
    title: "Grocery Web Application",
    description:
      "Full-stack e-commerce platform with product catalog, shopping cart, real-time inventory, and order tracking.",
    tech: ["Django", "FastAPI", "React", "PostgreSQL"],
    icon: "🛍️",
    impact: "Deployed with automated backups",
    link: "#",
  },
];

export const education = {
  degree: "Bachelor of Engineering (B.E.) — Computer Science",
  institution: "Meenakshi College of Engineering, Chennai",
  gpa: "8.6/10",
  period: "10/2021 – 05/2025",
};

export const certifications = [
  {
    title: "Artificial Intelligence and Machine Learning",
    issuer: "IBM",
    year: "2024",
  },
  {
    title: "Web Development Certificate",
    issuer: "AspiraSys",
    year: "2023",
  },
  {
    title: "MERN Stack Development",
    issuer: "Nerded",
    year: "2024",
  },
  {
    title: "The Complete Introduction to C++ Programming",
    issuer: "Udemy",
    year: "2023",
  },
];

export const awards = [
  {
    title: "Coding Excellence Award",
    organization: "Easwari College of Engineering",
    date: "October 2023",
  },
  {
    title: "Competitive Coding Recognition",
    organization: "Meenakshi Sundararajan Engineering College",
    date: "2023",
  },
];

export const whyChooseMe = [
  {
    title: "Production-Ready Code",
    description:
      "I don't just build prototypes—I ship production-grade systems that scale and perform under real-world load.",
    icon: "🚀",
  },
  {
    title: "Full-Stack + AI Expertise",
    description:
      "Rare combo: I can architect your backend, train your models, AND make your frontend look good.",
    icon: "🎯",
  },
  {
    title: "Real-Time Systems Pro",
    description:
      "WebSockets, Kafka, streaming pipelines—if it needs to happen NOW, I've got you covered.",
    icon: "⚡",
  },
  {
    title: "Clear Communication",
    description:
      "I actually respond to messages and explain complex tech in plain English (or emojis 😄).",
    icon: "💬",
  },
];
