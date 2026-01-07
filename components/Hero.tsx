"use client";

import { BsCpuFill, BsLightningCharge, BsGearWideConnected, BsStack, BsRocketTakeoff, BsCupHot } from "react-icons/bs";
import { FaLightbulb, FaTools } from "react-icons/fa";

export default function Hero() {
    return (
        <header className="hero" id="home">
            <div className="container-custom">
                {/* CHANGED: Remove inline grid, use responsive class */}
                <div className="hero-grid">
                    {/* Left Content */}
                    <div className="hero-content">
                        {/* Title Badge */}
                        <div className="title" style={{ marginBottom: "1rem" }}>
                            <BsCpuFill style={{ marginRight: "0.5rem", display: "inline" }} />
                            AI/ML Engineer & Full-Stack Developer
                        </div>

                        {/* Name */}
                        <h1 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: "bold", marginBottom: "1rem" }}>
                            Hi there! <span style={{ fontSize: "2.5rem" }}>👋</span>
                            <br />
                            I&apos;m <span className="gradient-name">Muhammed Suhaib</span>
                        </h1>

                        {/* Tagline */}
                        <div style={{ marginBottom: "1rem" }}>
                            <span className="lead-muted">
                                Making machines smarter, one algorithm at a time...
                            </span>
                        </div>

                        {/* Description */}
                        <p className="lead-muted" style={{ marginBottom: "1.5rem" }}>
                            I&apos;m a production-focused ML engineer and full-stack developer
                            who enjoys building <span className="accent">real-time systems</span>,
                            training <span className="accent">smart models</span>, and creating{" "}
                            <span className="accent">scalable web APIs</span>. When I&apos;m not
                            teaching computers to be clever, I&apos;m probably debugging why they
                            decided to be stubborn instead! <span style={{ fontSize: "1.5rem" }}>🤖</span>
                        </p>

                        {/* Fun Fact Box */}
                        <div className="fun-fact" style={{ marginBottom: "1.5rem" }}>
                            <strong>
                                <FaLightbulb style={{ marginRight: "0.5rem", color: "#FEA706", display: "inline" }} />
                                Fun Fact:
                            </strong>
                            <p style={{ marginBottom: 0, marginTop: "0.5rem", color: "var(--color-text-secondary)" }}>
                                I once spent 6 hours debugging a model that wasn&apos;t learning,
                                only to discover I forgot to shuffle my training data. Now I have
                                trust issues with random number generators!{" "}
                                <span style={{ fontSize: "1.25rem" }}>😅</span>
                            </p>
                        </div>

                        {/* Superpowers */}
                        <div style={{ marginBottom: "1.5rem" }}>
                            <div style={{ marginBottom: "0.75rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <FaTools style={{ color: "var(--color-accent)" }} />
                                My Superpowers
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap" }}>
                                <div className="skill-pill">
                                    <BsCpuFill /> Making AI Less Artificial
                                </div>
                                <div className="skill-pill">
                                    <BsGearWideConnected /> MLOps Magic
                                </div>
                                <div className="skill-pill">
                                    <BsLightningCharge /> Real-time Data Wizardry
                                </div>
                                <div className="skill-pill">
                                    <BsStack /> Full-Stack Sorcery
                                </div>
                            </div>
                        </div>

                        {/* CTA Buttons - use class for responsive stacking */}
                        <div className="hero-buttons">
                            <button
                                className="btn-primary-custom"
                                style={{ fontSize: "1.1rem", padding: "0.75rem 1.5rem" }}
                                onClick={() => (window.location.href = "#projects")}
                            >
                                <BsRocketTakeoff />
                                See My Creations
                            </button>
                            <button
                                className="btn-outline-custom"
                                style={{ fontSize: "1.1rem", padding: "0.75rem 1.5rem" }}
                                onClick={() => (window.location.href = "#contact")}
                            >
                                <BsCupHot />
                                Coffee Chat?
                            </button>
                        </div>
                    </div>

                    {/* Right Content - Code Block */}
                    <div className="hero-code-block">
                        <div
                            className="code-block"
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: "center",
                            }}
                        >
                            <div
                                style={{
                                    color: "var(--color-accent)",
                                    marginBottom: "1rem",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: "0.25rem",
                                }}
                            >
                                <span>$</span>
                                <span>suhaib@suhaiblabs:~$</span>
                            </div>
                            <div style={{ color: "#00ff00", marginBottom: "0.5rem" }}>
                                &gt; python train_awesome_model.py
                            </div>
                            <div style={{ color: "var(--color-text-secondary)", marginBottom: "0.5rem", fontSize: "0.9rem" }}>
                                Training... <span className="cursor-blink">▊</span>
                            </div>
                            <div style={{ color: "#00ff00", fontSize: "0.9rem" }}>
                                ✅ Model deployed successfully!
                            </div>
                            <div style={{ color: "var(--color-accent)", fontSize: "0.9rem", marginTop: "1rem" }}>
                                Accuracy: 99.9% <span style={{ fontSize: "1.25rem" }}>🎯</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
