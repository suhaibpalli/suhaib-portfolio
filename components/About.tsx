"use client";

import { useState } from "react";
import { FaRobot, FaCode, FaHeart, FaCogs, FaTools, FaCheckCircle, FaUser, FaSmile } from "react-icons/fa";
import { BsPlusCircle, BsDashCircle } from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";

export default function About() {
    const [showMLDetails, setShowMLDetails] = useState(false);
    const [showFSDetails, setShowFSDetails] = useState(false);

    return (
        <section id="about" style={{ padding: "6rem 0" }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">
                        <FaUser style={{ marginRight: "0.75rem", display: "inline" }} />
                        Who Am I?
                    </h2>
                </motion.div>

                <div className="grid-2-cols">
                    {/* AI/ML Card */}
                    <motion.div
                        className="card-glass"
                        style={{ padding: "2rem" }}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <h5 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <span style={{
                                background: "rgba(124, 58, 237, 0.1)",
                                padding: "0.75rem",
                                borderRadius: "50%",
                                color: "var(--color-primary)"
                            }}>
                                <FaRobot size={24} />
                            </span>
                            <div>
                                AI/ML Engineer
                                <small style={{ display: "block", marginTop: "0.25rem", color: "var(--color-text-muted)", fontSize: "0.875rem", fontWeight: "normal" }}>
                                    (The fun stuff!)
                                </small>
                            </div>
                        </h5>

                        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem", lineHeight: 1.7 }}>
                            I design, prototype, and deploy ML models that actually work in
                            production (shocking, I know!). My specialty is turning research
                            papers into real systems that don&apos;t crash at 3 AM.
                        </p>

                        <button
                            className="btn-outline-custom"
                            style={{ fontSize: "0.875rem", width: "100%", justifyContent: "center" }}
                            onClick={() => setShowMLDetails(!showMLDetails)}
                        >
                            {showMLDetails ? <BsDashCircle /> : <BsPlusCircle />}
                            {showMLDetails ? "Hide" : "See Technical"} Details
                        </button>

                        <AnimatePresence>
                            {showMLDetails && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                    animate={{ height: "auto", opacity: 1, marginTop: "1.5rem" }}
                                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                    style={{ overflow: "hidden" }}
                                >
                                    <div style={{ background: "rgba(0,0,0,0.03)", padding: "1rem", borderRadius: "0.8rem" }}>
                                        <h6 className="accent" style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                            <FaCogs /> What I Actually Do:
                                        </h6>
                                        <ul className="space-y-3" style={{ listStyle: "none", padding: 0 }}>
                                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                                                <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                                <span><strong>Modeling:</strong> XGBoost, TensorFlow, PyTorch</span>
                                            </li>
                                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                                                <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                                <span><strong>MLOps:</strong> Docker, CI/CD, model versioning</span>
                                            </li>
                                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                                                <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                                <span><strong>Real-time:</strong> Kafka, Apache Beam</span>
                                            </li>
                                        </ul>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Full-Stack Card */}
                    <motion.div
                        className="card-glass"
                        style={{ padding: "2rem" }}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h5 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <span style={{
                                background: "rgba(245, 158, 11, 0.1)",
                                padding: "0.75rem",
                                borderRadius: "50%",
                                color: "var(--color-accent)"
                            }}>
                                <FaCode size={24} />
                            </span>
                            <div>
                                Full-Stack Developer
                                <small style={{ display: "block", marginTop: "0.25rem", color: "var(--color-text-muted)", fontSize: "0.875rem", fontWeight: "normal" }}>
                                    (The practical stuff!)
                                </small>
                            </div>
                        </h5>

                        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem", lineHeight: 1.7 }}>
                            I build web apps that don&apos;t just look pretty but actually do useful
                            things. From APIs that respond faster than my reflexes to UIs that
                            even my grandmother could use!
                        </p>

                        <button
                            className="btn-outline-custom"
                            style={{ fontSize: "0.875rem", width: "100%", justifyContent: "center" }}
                            onClick={() => setShowFSDetails(!showFSDetails)}
                        >
                            {showFSDetails ? <BsDashCircle /> : <BsPlusCircle />}
                            {showFSDetails ? "Hide" : "See Technical"} Details
                        </button>

                        <AnimatePresence>
                            {showFSDetails && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                    animate={{ height: "auto", opacity: 1, marginTop: "1.5rem" }}
                                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                    style={{ overflow: "hidden" }}
                                >
                                    <div style={{ background: "rgba(0,0,0,0.03)", padding: "1rem", borderRadius: "0.8rem" }}>
                                        <h6 className="accent" style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                            <FaTools /> My Arsenal:
                                        </h6>
                                        <ul className="space-y-3" style={{ listStyle: "none", padding: 0 }}>
                                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                                                <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                                <span><strong>Backend:</strong> Django, FastAPI, PostgreSQL</span>
                                            </li>
                                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                                                <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                                <span><strong>Frontend:</strong> React, Bootstrap, JavaScript</span>
                                            </li>
                                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                                                <FaCheckCircle style={{ color: "#22c55e", marginTop: "0.25rem", flexShrink: 0 }} />
                                                <span><strong>DevOps:</strong> Docker, GCP, CI/CD</span>
                                            </li>
                                        </ul>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {/* Personal Touch */}
                <motion.div
                    style={{ marginTop: "3rem" }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <div className="card-glass" style={{
                        background: "linear-gradient(45deg, rgba(var(--color-primary-rgb), 0.05), rgba(var(--color-accent-rgb), 0.05))",
                        padding: "2rem",
                        textAlign: "center",
                        border: "1px dashed var(--color-border)"
                    }}>
                        <h6 style={{ marginBottom: "1rem", fontWeight: "bold", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                            <FaHeart style={{ color: "#ef4444" }} />
                            When I&apos;m Not Coding...
                        </h6>
                        <p style={{ color: "var(--color-text-secondary)", marginBottom: 0, maxWidth: "800px", margin: "0 auto", lineHeight: 1.8 }}>
                            You&apos;ll find me exploring the latest AI research papers (nerd alert! <FaSmile style={{ fontSize: "1rem", display: "inline", marginLeft: "0.25rem", color: "var(--color-accent)" }} />), contributing to open-source
                            projects, mentoring fellow developers, or trying to explain to my
                            family why &ldquo;turning it off and on again&rdquo; really does solve 90% of
                            tech problems. I&apos;m also available for freelance projects and consulting&nbsp;&mdash;&nbsp;because sharing knowledge is almost as fun as acquiring it!
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
