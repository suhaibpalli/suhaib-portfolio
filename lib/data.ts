
export const personalInfo = {
  name: "Muhammed Suhaib",
  title: "AI/ML Engineer & Full-Stack Developer | Production ML Specialist",
  tagline: "Teaching machines to learn while debugging why they're stubborn 🤖",
  location: "Chennai, Tamil Nadu",
  phone: "+91 9150448003",
  email: "suhaib.palli@gmail.com",
  github: "https://github.com/suhaibpalli",
  linkedin: "https://linkedin.com/in/muhammed-suhaib-07682b150",
  portfolio: "https://suhaibport.netlify.app",
};

export const bio = {
  short:
    "Production ML and MLOps engineer with hands-on experience building end-to-end SaaS platforms, real-time data pipelines, and AI-powered applications that actually work in production (shocking, I know!).",
  long: "I'm a production-focused ML engineer and full-stack developer who specializes in turning coffee into code and research papers into real systems that don't crash at 3 AM. From architecting B2B marketplaces to building telehealth platforms with AI scribes, I turn complex problems into elegant, production-ready solutions. When I'm not teaching machines to learn, I'm probably debugging why they're being stubborn!",
  funFact:
    "I once spent 6 hours debugging a model that wasn't learning, only to discover I forgot to shuffle my training data. Now I have trust issues with random number generators! 😅",
};

export const skills = {
  languages: [
    { name: "Python", label: "Python (my first love ❤️)", icon: "🐍" },
    { name: "JavaScript", label: "JavaScript", icon: "💛" },
    { name: "TypeScript", label: "TypeScript", icon: "💙" },
    { name: "C++", label: "C++", icon: "⚙️" },
    { name: "Java", label: "Java", icon: "☕" },
    { name: "SQL", label: "SQL", icon: "🗄️" },
  ],

  webFrameworks: [
    { name: "FastAPI", label: "FastAPI (lightning fast ⚡)", icon: "⚡" },
    { name: "Django", label: "Django (the web framework for perfectionists)", icon: "🎸" },
    { name: "Next.js", label: "Next.js", icon: "▲" },
    { name: "React", label: "React", icon: "⚛️" },
    { name: "REST APIs", label: "REST APIs", icon: "🔌" },
    { name: "WebSockets", label: "WebSockets", icon: "🔄" },
    { name: "LiveKit", label: "LiveKit", icon: "🎥" },
  ],

  mlFrameworks: [
    { name: "TensorFlow", label: "TensorFlow (when I need the big guns)", icon: "🧠" },
    { name: "PyTorch", label: "PyTorch (my go-to for research)", icon: "🔥" },
    { name: "scikit-learn", label: "scikit-learn", icon: "🔬" },
    { name: "XGBoost", label: "XGBoost (gradient boosting magic)", icon: "🚀" },
    { name: "LangChain", label: "LangChain", icon: "🔗" },
    { name: "LLM APIs", label: "OpenAI/Anthropic APIs", icon: "🤖" },
  ],

  dataEngineering: [
    { name: "Kafka", label: "Kafka (streaming ninja)", icon: "📡" },
    { name: "Apache Beam", label: "Apache Beam", icon: "🌊" },
    { name: "Google Dataflow", label: "Google Dataflow", icon: "🌐" },
    { name: "BigQuery", label: "BigQuery", icon: "📊" },
    { name: "Protobuf", label: "Protobuf", icon: "📦" },
    { name: "Redis Streams", label: "Redis Streams", icon: "💨" },
  ],

  cloudDevOps: [
    { name: "GCP", label: "Google Cloud Platform", icon: "☁️" },
    { name: "Docker", label: "Docker (containerize all the things!)", icon: "🐳" },
    { name: "CI/CD", label: "CI/CD", icon: "🔄" },
    { name: "Cloud Run", label: "Cloud Run", icon: "🏃" },
    { name: "Nginx", label: "Nginx", icon: "🌐" },
    { name: "Linux", label: "Linux (terminal is my home)", icon: "🐧" },
  ],

  databases: [
    { name: "PostgreSQL", label: "PostgreSQL (the reliable one)", icon: "🐘" },
    { name: "MongoDB", label: "MongoDB", icon: "🍃" },
    { name: "Redis", label: "Redis (when speed matters)", icon: "⚡" },
    { name: "Pinecone", label: "Pinecone (Vector DB)", icon: "🌲" },
  ],

  essentials: [
    { name: "Git", label: "Git (my time machine)", icon: "🕰️" },
    { name: "Coffee", label: "Coffee (essential dependency!)", icon: "☕" },
    { name: "Stack Overflow", label: "Stack Overflow (my therapist)", icon: "💬" },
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
      "Architecting and deploying full-stack solutions that actually scale (unlike my coffee intake)",
      "Built real-time data pipelines using Apache Beam + Kafka processing 1M+ records daily",
      "Engineered AI/ML inference pipelines integrated into FastAPI microservices with streaming capabilities",
      "Led architecture design for mwpuae.ae B2B marketplace connecting Middle Eastern suppliers with global buyers",
      "Implemented containerized microservice deployments with Docker because 'it works on my machine' isn't good enough",
      "Created comprehensive technical specifications (the documentation others actually want to read)",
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
      "Built CRM & Lead Monetization system generating $8/lead with ~50% margin (yes, real money!)",
      "Developed AI Scribe Summarizer using LLMs, reducing clinical documentation time by 40% (doctors love me)",
      "Engineered Telehealth Video Platform (Zoom-clone) using LiveKit supporting 200+ daily sessions",
      "Created AI-powered Form Builder reducing form creation time from 2 hours to 15 minutes (time is money)",
      "Implemented EDI 837P Claims Parser reducing claim rejections by 25% (insurance companies hate this one trick)",
      "Built ML models for revenue/denial prediction with 92% accuracy (better than my weather predictions)",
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
      "Real-time video conferencing platform for healthcare that doesn't freeze when you're mid-diagnosis! Supporting 50+ concurrent sessions because doctors shouldn't wait for video to buffer. Built with LiveKit for crystal-clear quality and zero awkward frozen faces. 🎥",
    tech: ["Python", "FastAPI", "WebSockets", "LiveKit", "PostgreSQL", "Redis"],
    icon: "🎥",
    impact: "200+ daily therapy sessions",
    category: "Healthcare",
  },
  {
    title: "ShipStream: Reverse Auction Logistics Marketplace",
    description:
      "Ever wished shipping could be fun? Me neither. But this marketplace makes it efficient at least! Real-time bidding where transporters compete for your business like it's the Hunger Games (but with trucks). Complete with GPS tracking so you know exactly when to panic. 🚚",
    tech: ["Django", "FastAPI", "Next.js", "PostgreSQL", "Redis", "WebSockets"],
    icon: "🚚",
    impact: "Designed to handle 50K jobs/month",
    category: "Full-Stack",
  },
  {
    title: "AI-powered Form Builder",
    description:
      "Drag-and-drop form creator that's smarter than your average bear. AI suggests fields so intelligent, you'll wonder if it's reading your mind (it's not, that's version 2.0). Reduced form creation time from 2 hours to 15 minutes, giving therapists more time for actual therapy. 📝",
    tech: ["React", "FastAPI", "OpenAI API", "PostgreSQL"],
    icon: "📝",
    impact: "15 minutes form creation (down from 2 hours)",
    category: "AI/ML",
  },
  {
    title: "Invoice Reminder System",
    description:
      "AI-powered invoice chaser with personality! Because nothing says 'pay me' like a smartly-worded reminder with real-time notifications. Your clients will actually enjoy getting payment reminders (maybe). Built with Google Gemini AI for creative yet professional nagging. 📧",
    tech: ["FastAPI", "Google Gemini AI", "WebSockets", "Python"],
    icon: "📧",
    impact: "85% response rate on payment reminders",
    category: "AI/ML",
  },
  {
    title: "Real-time Stock Price Tracker",
    description:
      "Migrated from Flask to FastAPI because speed matters when money's on the line! Kafka streaming for prices that update faster than your heartbeat during market volatility. Real-time predictions with <100ms latency because every millisecond counts. 📈",
    tech: ["FastAPI", "Kafka", "Docker", "Redis", "TensorFlow"],
    icon: "📈",
    impact: "<100ms latency for predictions",
    category: "Real-time",
  },
  {
    title: "AI-LMS Chat Integration",
    description:
      "Built an AI study buddy that never sleeps, never complains, and knows more than your professor (don't tell them I said that). Perfect for those 2 AM study sessions when you're questioning your life choices. RAG-powered for accurate, context-aware answers. 🤖",
    tech: ["NLP", "FastAPI", "LangChain", "RAG", "React"],
    icon: "🤖",
    impact: "Helped 500+ students ace their exams",
    category: "AI/ML",
  },
  {
    title: "MLOps - Churn/Denial Prediction",
    description:
      "Predicting customer churn before they even know they want to leave! It's like having a crystal ball, but with XGBoost. Complete pipeline from 'uh oh' to 'got it under control'. Achieved 92% accuracy, which is better than my ability to predict what I'll have for lunch. 🔮",
    tech: ["XGBoost", "TensorFlow", "FastAPI", "Docker", "MLOps"],
    icon: "🤖",
    impact: "92% prediction accuracy",
    category: "AI/ML",
  },
  {
    title: "Market Basket Analysis",
    description:
      "Discovered groundbreaking insights like 'people who buy bread also buy butter'. Nobel Prize pending! But seriously, applied Apriori algorithm to 50K+ transactions for real cross-sell opportunities. Generated 200+ association rules that actually made the marketing team happy. 🛒",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn"],
    icon: "🛒",
    impact: "200+ association rules generated",
    category: "AI/ML",
  },
  {
    title: "YOLO Object Detection Demo",
    description:
      "Trained a model that spots objects faster than I spot bugs in my code (which isn't saying much, but still impressive!). Real-time detection at 30fps because slow AI is boring AI. Trained on Colab's T4 GPU with live webcam integration. 👁️",
    tech: ["YOLO", "PyTorch", "OpenCV", "FastAPI", "Colab"],
    icon: "👁️",
    impact: "Real-time detection at 30fps",
    category: "AI/ML",
  },
  {
    title: "Grocery Web Application",
    description:
      "Full-stack grocery platform for people who have better things to do than go to actual stores (like me). Real-time inventory so you're not disappointed when your favorite snack is out of stock. Complete with order tracking and payment integration. 🛍️",
    tech: ["Django", "FastAPI", "React", "PostgreSQL"],
    icon: "🛍️",
    impact: "99.9% uptime with automated backups",
    category: "Full-Stack",
  },
];

export const education = {
  degree: "Bachelor of Engineering (B.E.) — Computer Science",
  institution: "Meenakshi College of Engineering, Chennai",
  gpa: "8.6/10",
  period: "10/2021 – 05/2025",
  funFact:
    "Where I learned that 'It works on my machine' is not an acceptable excuse in production! 🎓",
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

export const awards = [
  {
    title: "Coding Excellence Award",
    organization: "Easwari College of Engineering",
    date: "October 2023",
    icon: "🏆",
  },
  {
    title: "Competitive Coding Recognition",
    organization: "Meenakshi Sundararajan Engineering College",
    date: "2023",
    icon: "🥇",
  },
];

export const whyChooseMe = [
  {
    title: "Production-Ready Code",
    description:
      "I don't just build prototypes that demo well—I ship production-grade systems that scale, perform under real-world load, and don't wake you up at 3 AM with error alerts. 🚀",
    icon: "🚀",
  },
  {
    title: "Full-Stack + AI Expertise",
    description:
      "Rare combo: I can architect your backend, train your models, AND make your frontend look good. It's like having a Swiss Army knife, but for tech. 🎯",
    icon: "🎯",
  },
  {
    title: "Real-Time Systems Pro",
    description:
      "WebSockets, Kafka, streaming pipelines—if it needs to happen NOW, I've got you covered. Built systems processing 1M+ records daily without breaking a sweat. ⚡",
    icon: "⚡",
  },
  {
    title: "Clear Communication",
    description:
      "I actually respond to messages (shocking, I know!) and explain complex tech in plain English. Or with emojis. Whatever works! 💬",
    icon: "💬",
  },
  {
    title: "Problem Solver",
    description:
      "Give me a problem at 9 AM, I'll give you a solution by lunch. I debug faster than most people decide what to eat for breakfast. 🔧",
    icon: "🔧",
  },
  {
    title: "Sense of Humor",
    description:
      "Code reviews are more fun when I'm involved. I believe debugging should come with dad jokes and that production errors are just unexpected features in disguise. 😄",
    icon: "😄",
  },
];

export const techFacts = [
  "Did you know? The first computer bug was an actual bug - a moth stuck in a relay! 🦋",
  "Fun fact: Python was named after Monty Python's Flying Circus, not the snake! 🐍",
  "Trivia: The term 'debugging' was coined by Grace Hopper in 1947! 🐛",
  "Cool fact: JavaScript was created in just 10 days! (explains a lot, doesn't it?) ⚡",
  "Did you know? The '@' symbol in email was chosen because it was rarely used! @",
  "Fun fact: The first 1GB hard drive weighed over 500 pounds and cost $40,000! 💾",
  "Trivia: WiFi doesn't stand for 'Wireless Fidelity' - it's just a made-up name! 📡",
  "Cool fact: The first webcam was created at Cambridge to monitor a coffee pot! ☕",
  "Did you know? Linux's penguin mascot is named Tux! 🐧",
  "Fun fact: The first computer mouse was made of wood! 🖱️",
];

