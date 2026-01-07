"use client";

import { useState } from "react";
import { FaRobot, FaCode, FaHeart, FaCogs, FaTools, FaCheckCircle } from "react-icons/fa";
import { BsPlusCircle } from "react-icons/bs";

export default function About() {
    const [showMLDetails, setShowMLDetails] = useState(false);
    const [showFSDetails, setShowFSDetails] = useState(false);

    return (
        <section id="about" style={{ padding: "4rem 0" }}>
            <div className="container-custom">
                <h2 className="section-title">
                    <span style={{ marginRight: "0.75rem" }}>👤</span>Who Am I?
                </h2>

                <div className="grid-2-cols">
                    {/* AI/ML Card */}
                    <div className="card-dark" style={{ padding: "1.5rem" }}>
                        <h5 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <FaRobot style={{ color: "var(--color-accent)" }} />
                            AI/ML Engineer <span style={{ fontSize: "1.5rem" }}>🧠</span>
                            <small style={{ display: "block", marginTop: "0.25rem", color: "var(--color-text-muted)", fontSize: "0.875rem", fontWeight: "normal" }}>
                                (The fun stuff!)
                            </small>
                        </h5>

                        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
                            I design, prototype, and deploy ML models that actually work in
                            production (shocking, I know!). My specialty is turning research
                            papers into real systems that don&apos;t crash at 3 AM.
                        </p>

                        <button
                            className="btn-outline-custom"
                            style={{ fontSize: "0.875rem", marginBottom: "1rem" }}
                            onClick={() => setShowMLDetails(!showMLDetails)}
                        >
                            <BsPlusCircle />
                            {showMLDetails ? "Hide" : "The Technical"} Details
                        </button>

                        {showMLDetails && (
                            <div style={{ marginTop: "1rem" }}>
                                <h6 className="accent" style={{ marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                    <FaCogs /> What I Actually Do:
                                </h6>
                                <ul className="space-y-2" style={{ listStyle: "none", padding: 0 }}>
                                    <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                        <span><strong>Modeling:</strong> XGBoost, TensorFlow, PyTorch</span>
                                    </li>
                                    <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                        <span><strong>MLOps:</strong> Docker, CI/CD, model versioning</span>
                                    </li>
                                    <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                        <span><strong>Real-time:</strong> Kafka, Apache Beam</span>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Full-Stack Card */}
                    <div className="card-dark" style={{ padding: "1.5rem" }}>
                        <h5 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <FaCode style={{ color: "var(--color-accent)" }} />
                            Full-Stack Developer <span style={{ fontSize: "1.5rem" }}>💻</span>
                            <small style={{ display: "block", marginTop: "0.25rem", color: "var(--color-text-muted)", fontSize: "0.875rem", fontWeight: "normal" }}>
                                (The practical stuff!)
                            </small>
                        </h5>

                        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
                            I build web apps that don&apos;t just look pretty but actually do useful
                            things. From APIs that respond faster than my reflexes to UIs that
                            even my grandmother could use!
                        </p>

                        <button
                            className="btn-outline-custom"
                            style={{ fontSize: "0.875rem", marginBottom: "1rem" }}
                            onClick={() => setShowFSDetails(!showFSDetails)}
                        >
                            <BsPlusCircle />
                            {showFSDetails ? "Hide" : "The Technical"} Details
                        </button>

                        {showFSDetails && (
                            <div style={{ marginTop: "1rem" }}>
                                <h6 className="accent" style={{ marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                    <FaTools /> My Arsenal:
                                </h6>
                                <ul className="space-y-2" style={{ listStyle: "none", padding: 0 }}>
                                    <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                        <span><strong>Backend:</strong> Django, FastAPI, PostgreSQL</span>
                                    </li>
                                    <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                        <span><strong>Frontend:</strong> React, Bootstrap, JavaScript</span>
                                    </li>
                                    <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                                        <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                        <span><strong>DevOps:</strong> Docker, GCP, CI/CD</span>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Personal Touch */}
                <div style={{ marginTop: "2rem" }}>
                    <div className="fun-fact">
                        <h6 style={{ marginBottom: "0.75rem", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                            <FaHeart style={{ color: "#ef4444" }} />
                            When I&apos;m Not Coding...
                        </h6>
                        <p style={{ color: "var(--color-text-secondary)", marginBottom: 0 }}>
                            You&apos;ll find me exploring the latest AI research papers (nerd alert!{" "}
                            <span style={{ fontSize: "1.25rem" }}>🤓</span>), contributing to open-source
                            projects, mentoring fellow developers, or trying to explain to my
                            family why &ldquo;turning it off and on again&rdquo; really does solve 90% of
                            tech problems. I&apos;m also available for freelance projects and consulting&nbsp;&mdash;&nbsp;because sharing knowledge is almost as fun as acquiring it!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
