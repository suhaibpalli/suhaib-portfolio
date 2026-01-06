"use client";

import {
    FaChartLine,
    FaEye,
    FaRobot,
    FaShoppingCart,
    FaEnvelope,
    FaBrain,
    FaExternalLinkAlt,
    FaGithub,
    FaInfoCircle,
} from "react-icons/fa";

const projects = [
    {
        icon: FaChartLine,
        title: "Market Basket Analysis",
        description: "Applied the Apriori algorithm to discover hidden patterns in customer behavior. Turns out people who buy bread also buy butter - groundbreaking! 🍞",
        tags: ["Python", "Pandas", "NumPy", "Apriori"],
        demo: "marketbasket.suhaiblabs.info",
    },
    {
        icon: FaEye,
        title: "YOLO Object Detection",
        description: "Trained a YOLO model that can spot objects faster than I can spot bugs in my code. 👁️",
        tags: ["YOLO", "PyTorch", "OpenCV", "Colab"],
        demo: "yolo.suhaiblabs.info",
    },
    {
        icon: FaRobot,
        title: "AI-LMS Integration",
        description: "Built an AI assistant that helps students with their coursework. It's like having a really smart study buddy! 🤖",
        tags: ["NLP", "FastAPI", "LangChain", "RAG"],
        demo: "lms.suhaiblabs.info",
    },
    {
        icon: FaShoppingCart,
        title: "Grocery Web App",
        description: "A full-stack grocery platform where users can shop for groceries online. 🛒",
        tags: ["Django", "FastAPI", "JavaScript", "Bootstrap"],
        demo: "grocery.suhaiblabs.info",
    },
    {
        icon: FaEnvelope,
        title: "Invoice Reminder System",
        description: "AI-powered invoice reminder system with real-time WebSocket notifications. 📧",
        tags: ["FastAPI", "Google Gemini AI", "WebSockets", "Python"],
        demo: "invoices.suhaiblabs.info",
    },
    {
        icon: FaBrain,
        title: "MLOps Churn Prediction",
        description: "Complete MLOps pipeline from feature engineering to packaged inference API. 🔮",
        tags: ["XGBoost", "MLOps", "Docker", "FastAPI"],
        demo: "churn.suhaiblabs.info",
    },
];

export default function Projects() {
    return (
        <section id="projects" style={{ padding: "4rem 0" }}>
            <div className="container-custom">
                <h2 className="section-title">
                    <span style={{ marginRight: "0.75rem" }}>🚀</span>Cool Stuff I&apos;ve Built
                </h2>

                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <p className="lead-muted">
                        Here are some projects that kept me up at night (in a good way!).{" "}
                        <span style={{ fontSize: "1.25rem" }}>👨‍💻</span>
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid-3-cols">
                    {projects.map((project, index) => {
                        const Icon = project.icon;
                        return (
                            <div key={index} className="project-card">
                                <div className="project-icon bounce-animation">
                                    <Icon />
                                </div>
                                <h5 className="accent" style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
                                    {project.title}
                                </h5>
                                <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
                                    {project.description}
                                </p>
                                <div style={{ marginBottom: "1rem" }}>
                                    {project.tags.map((tag, idx) => (
                                        <span key={idx} className="tech-tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <small style={{ color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                                    <FaExternalLinkAlt />
                                    Demo: {project.demo}
                                </small>
                            </div>
                        );
                    })}
                </div>

                {/* View More */}
                <div style={{ textAlign: "center", marginTop: "2rem" }}>
                    <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                        <FaInfoCircle />
                        These are just the highlights! Check out my GitHub for more adventures in code.
                    </p>
                    <a
                        href="https://github.com/suhaibpalli"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-custom"
                    >
                        <FaGithub />
                        Explore My GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
