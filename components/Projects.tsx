"use client";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
    const projects = [
        {
            title: "Real-time Analytics Engine",
            description: "A high-throughput pipeline processing millions of events daily. Built with Apache Kafka, FastAPI, and optimized PostgreSQL queries.",
            tech: ["Python", "Kafka", "FastAPI", "PostgreSQL", "Docker"],
            github: "#",
            live: "#",
            featured: true
        },
        {
            title: "VisionAI Defect Detector",
            description: "Computer vision model for manufacturing quality control. Deployed on edge devices using TensorRT for sub-10ms inference time.",
            tech: ["PyTorch", "TensorRT", "C++", "React Dashboard"],
            github: "#",
            live: "#",
            featured: false
        },
        {
            title: "Auto-scaling MLOps Platform",
            description: "Custom Kubernetes operators to automatically scale ML model serving based on queue length and GPU utilization metrics.",
            tech: ["Go", "Kubernetes", "Prometheus", "GCP"],
            github: "#",
            live: "#",
            featured: true
        },
        {
            title: "SaaS Financial Dashboard",
            description: "Full-stack application providing predictive financial modeling for startups using historical data and XGBoost.",
            tech: ["Next.js", "Django REST", "XGBoost", "Tailwind"],
            github: "#",
            live: "#",
            featured: false
        }
    ];

    return (
        <section id="projects">
            <div className="container-custom">
                <div style={{ textAlign: "center" }}>
                    <h2 className="section-title">Selected Works</h2>
                </div>

                <div className="grid-2-cols">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card" style={{ background: project.featured ? "var(--color-primary)" : "#fff" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                                <h3 style={{ fontSize: "1.8rem", width: "80%" }}>{project.title}</h3>
                                <div style={{ display: "flex", gap: "0.5rem" }}>
                                    <a href={project.github} className="brutalist-hover" style={{ color: "#000", fontSize: "1.5rem", background: "#fff", border: "2px solid #000", padding: "0.25rem", boxShadow: "2px 2px 0px 0px #000" }}>
                                        <FaGithub />
                                    </a>
                                    <a href={project.live} className="brutalist-hover" style={{ color: "#000", fontSize: "1.5rem", background: "var(--color-accent)", border: "2px solid #000", padding: "0.25rem", boxShadow: "2px 2px 0px 0px #000" }}>
                                        <FaExternalLinkAlt />
                                    </a>
                                </div>
                            </div>

                            <p style={{ fontSize: "1.1rem", fontWeight: 500, marginBottom: "1.5rem", minHeight: "80px" }}>
                                {project.description}
                            </p>

                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "auto" }}>
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="tech-tag" style={{ background: project.featured ? "#fff" : "var(--color-bg)", border: "2px solid #000" }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: "center", marginTop: "4rem" }}>
                    <button className="btn-primary-custom" onClick={() => window.open('https://github.com/suhaibpalli', '_blank')}>
                        <FaGithub /> View More on GitHub
                    </button>
                </div>
            </div>
        </section>
    );
}
