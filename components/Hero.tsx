"use client";

import { BsCpuFill, BsLightningCharge, BsGearWideConnected, BsStack, BsRocketTakeoff, BsCupHot } from "react-icons/bs";
import { FaLightbulb, FaTools, FaHandPaper, FaRobot } from "react-icons/fa";

export default function Hero() {
    return (
        <section className="hero" id="home" style={{ paddingTop: "10rem", minHeight: "100vh", display: "flex", alignItems: "center" }}>
            <div className="container-custom">
                {/* CHANGED: Remove inline grid, use responsive class */}
                <div className="hero-grid">
                    {/* Left Content */}
                    <div className="hero-content">
                        {/* Title Badge */}
                        <div className="title" style={{
                            marginBottom: "2rem",
                            display: "inline-block",
                            background: "var(--color-primary)",
                            color: "#000",
                            padding: "0.5rem 1rem",
                            border: "4px solid #000",
                            boxShadow: "4px 4px 0px 0px #000",
                            fontWeight: 800,
                            textTransform: "uppercase"
                        }}>
                            <BsCpuFill style={{ marginRight: "0.5rem", display: "inline" }} />
                            AI/ML Engineer & Full-Stack Developer
                        </div>

                        {/* Name */}
                        <h1 className="display-1" style={{ marginBottom: "1.5rem" }}>
                            Hi there! <FaHandPaper style={{ display: "inline", color: "var(--color-primary)" }} />
                            <br />
                            I&apos;m <span style={{ background: "var(--color-accent)", padding: "0 0.5rem", border: "4px solid #000", boxShadow: "6px 6px 0px 0px #000", display: "inline-block", marginTop: "1rem" }}>Muhammed Suhaib</span>
                        </h1>

                        {/* Description */}
                        <p style={{
                            marginBottom: "2rem",
                            fontSize: "1.2rem",
                            fontWeight: 600,
                            borderLeft: "6px solid var(--color-primary)",
                            paddingLeft: "1rem",
                            background: "#fff",
                            padding: "1rem",
                            border: "4px solid #000",
                            boxShadow: "6px 6px 0px 0px #000"
                        }}>
                            I&apos;m a production-focused ML engineer and full-stack developer
                            who enjoys building <span style={{ background: "var(--color-accent)", padding: "0 4px", fontWeight: 800 }}>real-time systems</span>,
                            training <span style={{ background: "var(--color-accent)", padding: "0 4px", fontWeight: 800 }}>smart models</span>, and creating{" "}
                            <span style={{ background: "var(--color-accent)", padding: "0 4px", fontWeight: 800 }}>scalable web APIs</span>.
                        </p>

                        {/* Superpowers */}
                        <div style={{ marginBottom: "2rem" }}>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                                <div className="skill-pill">
                                    <BsCpuFill style={{ display: "inline", marginRight: "0.5rem" }}/> Making AI Less Artificial
                                </div>
                                <div className="skill-pill">
                                    <BsGearWideConnected style={{ display: "inline", marginRight: "0.5rem" }}/> MLOps Magic
                                </div>
                                <div className="skill-pill">
                                    <BsLightningCharge style={{ display: "inline", marginRight: "0.5rem" }}/> Real-time Data Wizardry
                                </div>
                                <div className="skill-pill">
                                    <BsStack style={{ display: "inline", marginRight: "0.5rem" }}/> Full-Stack Sorcery
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons - use class for responsive stacking */}
                        <div className="hero-buttons">
                            <button
                                className="btn-primary-custom"
                                onClick={() => (window.location.href = "#projects")}
                            >
                                <BsRocketTakeoff />
                                See My Creations
                            </button>
                            <button
                                className="btn-outline-custom"
                                onClick={() => (window.location.href = "#contact")}
                            >
                                <BsCupHot />
                                Coffee Chat?
                            </button>
                        </div>
                    </div>

                    {/* Right Content - Code Block */}
                    <div className="hero-code-block">
                        <div className="code-block" style={{ transform: "rotate(2deg)" }}>
                            <div style={{ color: "var(--color-accent)", marginBottom: "1rem" }}>
                                <span>$</span>
                                <span>suhaib@suhaiblabs:~$</span>
                            </div>
                            <div style={{ color: "#fff", marginBottom: "0.5rem" }}>
                                &gt; python train_awesome_model.py
                            </div>
                            <div style={{ color: "var(--color-text-muted)", marginBottom: "0.5rem", fontSize: "0.9rem" }}>
                                Training... <span className="cursor-blink" style={{ color: "var(--color-primary)" }}>▊</span>
                            </div>
                            <div style={{ color: "var(--color-primary)", fontSize: "0.9rem", fontWeight: 800 }}>
                                Model deployed successfully!
                            </div>
                            <div style={{ color: "#fff", fontSize: "0.9rem", marginTop: "1rem" }}>
                                Accuracy: <span style={{ background: "var(--color-accent)", color: "#000", padding: "0 4px" }}>99.9%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
