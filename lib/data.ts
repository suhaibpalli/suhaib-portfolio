export const personalInfo = {
  name: "Muhammed Suhaib",
  title: "AI/ML Engineer & Full-Stack Developer",
  location: "Chennai, Tamil Nadu",
  phone: "+91 91504 48003",
  email: "suhaib.palli@gmail.com",
  github: "https://github.com/suhaibpalli",
  linkedin: "https://linkedin.com/in/muhammed-suhaib-07682b150",
  portfolio: "suhaibport.netlify.app",
};

export const bio = {
  short:
    "Production ML and MLOps engineer and full-stack developer experienced building end-to-end SaaS features and ML POCs that move to production.",
  long: "I'm a production-focused ML engineer and full-stack developer who enjoys building real-time systems, training smart models, and creating scalable web APIs. When I'm not teaching computers to be clever, I'm probably debugging why they decided to be stubborn instead!",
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
  ],
  mlFrameworks: [
    "TensorFlow",
    "PyTorch",
    "scikit-learn",
    "XGBoost",
    "Pandas",
    "NumPy",
  ],
  dataEngineering: [
    "Kafka",
    "Apache Beam",
    "Google Dataflow",
    "BigQuery",
    "Protobuf",
  ],
  cloudDevOps: [
    "GCP",
    "Docker",
    "CI/CD",
    "Kubernetes",
    "Terraform",
    "Nginx",
  ],
  databases: ["PostgreSQL", "MongoDB", "Redis", "Pinecone"],
};

export const experience = [
  {
    company: "DELQ Solutions",
    role: "AI/ML Engineer (Full-time)",
    location: "Chennai",
    period: "08/2024 – Present",
    highlights: [
      "Full-stack delivery across frontend, backend, AI, DevOps and cloud",
      "Built and containerized microservices (FastAPI/Django) on GCP",
      "Engineered real-time data pipelines using Apache Beam + Kafka",
      "Designed ML features (data ingestion → training → packaged inference)",
      "Architected mwpuae.ae B2B marketplace",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Django",
      "Kafka",
      "Apache Beam",
      "BigQuery",
      "Docker",
      "GCP",
    ],
  },
  {
    company: "Amromed Solutions Pvt. Ltd.",
    role: "Python Developer",
    location: "Chennai",
    period: "01/2025 – 12/2025",
    highlights: [
      "Built Telehealth Zoom-clone (crm.therapypms.com)",
      "Developed AI Scribe Summarizer reducing doc time by 75%",
      "Created AI-powered Form Builder",
      "Implemented EDI 837P claims parser (scrubbing.therapypms.com)",
      "Delivered ML models for revenue/denial prediction",
    ],
    tech: [
      "FastAPI",
      "Django",
      "Docker",
      "Kafka",
      "TensorFlow",
      "scikit-learn",
      "GCP",
    ],
  },
];

export const projects = [
  {
    title: "Telehealth Video Platform (Zoom Clone)",
    description:
      "WebRTC/real-time integration for teleconsults with AI summarizer for session recordings.",
    tech: ["WebRTC", "FastAPI", "LiveKit", "PostgreSQL", "Redis"],
    icon: "🎥",
    link: "#",
  },
  {
    title: "Real-time Stock Price Tracker",
    description:
      "Converted Flask to FastAPI, integrated Kafka streaming for live price APIs.",
    tech: ["FastAPI", "Kafka", "Docker", "Redis"],
    icon: "📈",
    link: "#",
  },
  {
    title: "AI-powered Form Builder",
    description:
      "Drag-and-drop generator using AI to auto-suggest fields and validation rules.",
    tech: ["React", "FastAPI", "OpenAI API", "PostgreSQL"],
    icon: "📝",
    link: "#",
  },
  {
    title: "MLOps - Churn/Denial Prediction",
    description:
      "Feature engineering, XGBoost/TensorFlow training, and packaged inference APIs.",
    tech: ["XGBoost", "TensorFlow", "FastAPI", "Docker"],
    icon: "🤖",
    link: "#",
  },
  {
    title: "Market Basket Analysis",
    description:
      "Apriori algorithm to surface cross-sell opportunities using Python.",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn"],
    icon: "🛒",
    link: "#",
  },
  {
    title: "YOLO CV Demo",
    description:
      "Trained object detection model integrated with live webcam inference.",
    tech: ["YOLO", "PyTorch", "OpenCV", "FastAPI"],
    icon: "👁️",
    link: "#",
  },
];

export const certifications = [
  "Artificial Intelligence and Machine Learning — IBM",
  "Web Development Certificate — AspiraSys",
  "MERN Stack — Nerded",
  "The Complete Introduction to C++ Programming — Udemy",
  "Microsoft Office Certification — Microsoft",
];

export const awards = [
  "Coding Excellence Award — Easwari College of Engineering (10/2023)",
];
