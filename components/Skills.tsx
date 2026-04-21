"use client";

import { FaPython, FaReact, FaDocker, FaAws } from "react-icons/fa";
import { SiTensorflow, SiPytorch, SiDjango, SiFastapi, SiPostgresql, SiMongodb, SiApachekafka, SiGooglecloud, SiTypescript, SiNextdotjs } from "react-icons/si";

export default function Skills() {
    const skillCategories = [
        {
            title: "Machine Learning & AI",
            icon: <SiTensorflow />,
            skills: ["TensorFlow", "PyTorch", "Scikit-Learn", "NLP", "Computer Vision", "LLMs", "MLOps"],
            color: "var(--color-primary)"
        },
        {
            title: "Backend & Data",
            icon: <SiDjango />,
            skills: ["Python", "Django", "FastAPI", "PostgreSQL", "MongoDB", "Kafka", "Redis"],
            color: "var(--color-accent)"
        },
        {
            title: "Frontend Development",
            icon: <FaReact />,
            skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"],
            color: "#fff"
        },
        {
            title: "Cloud & DevOps",
            icon: <SiGooglecloud />,
            skills: ["GCP", "AWS", "Docker", "Kubernetes", "CI/CD", "Terraform", "Git"],
            color: "var(--color-primary)"
        }
    ];

    return (
        <section id="skills" style={{ background: "#000", color: "#fff", borderBottom: "4px solid #000" }}>
            <div className="container-custom">
                <div style={{ textAlign: "center" }}>
                    <h2 className="section-title" style={{ background: "#fff", color: "#000" }}>Tech Stack</h2>
                </div>

                <div className="grid-2-cols">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="card-dark" style={{ background: category.color, color: "#000" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                                <div style={{ fontSize: "2.5rem", background: "#000", color: "#fff", padding: "0.5rem", border: "4px solid #000", boxShadow: "4px 4px 0px 0px #fff" }}>
                                    {category.icon}
                                </div>
                                <h3 style={{ fontSize: "1.8rem" }}>{category.title}</h3>
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                {category.skills.map((skill, i) => (
                                    <span key={i} className="skill-pill" style={{ background: "#000", color: "#fff", border: "2px solid #000" }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
