"use client";

import { BsCpuFill, BsLightningCharge, BsGearWideConnected, BsStack, BsRocketTakeoff, BsCupHot } from "react-icons/bs";
import { FaLightbulb, FaTools, FaHandPaper, FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Hero() {
    return (
        <header className="hero" id="home">
            <div className="container-custom">
                <div className="hero-grid">
                    {/* Left Content */}
                    <div className="hero-content">
                        {/* Title Badge */}
                        <motion.div
                            className="title-badge"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <BsCpuFill style={{ marginRight: "0.5rem", display: "inline" }} />
                            AI/ML Engineer & Full-Stack Developer
                        </motion.div>

                        {/* Name */}
                        <motion.h1
                            style={{
                                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                                fontWeight: 800,
                                marginBottom: "1.5rem",
                                lineHeight: 1.1,
                                letterSpacing: "-0.02em"
                            }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            Hi there! <motion.span
                                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                style={{ display: "inline-block", marginLeft: "0.5rem", color: "var(--color-accent)" }}
                            >
                                <FaHandPaper />
                            </motion.span>
                            <br />
                            I&apos;m <span className="gradient-text">Muhammed Suhaib</span>
                        </motion.h1>

                        {/* Tagline */}
                        <motion.div
                            style={{ marginBottom: "1.5rem" }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <span style={{
                                color: "var(--color-text-secondary)",
                                fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
                                fontWeight: 500
                            }}>
                                Making machines smarter, one algorithm at a time...
                                <FaRobot style={{ fontSize: "1.25rem", display: "inline", marginLeft: "0.5rem", color: "var(--color-primary)" }} />
                            </span>
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            style={{
                                marginBottom: "2rem",
                                color: "var(--color-text-muted)",
                                fontSize: "clamp(1rem, 2vw, 1.1rem)",
                                maxWidth: "600px"
                            }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            I&apos;m a production-focused ML engineer and full-stack developer
                            who enjoys building <span className="accent" style={{fontWeight: 600}}>real-time systems</span>,
                            training <span className="accent" style={{fontWeight: 600}}>smart models</span>, and creating{" "}
                            <span className="accent" style={{fontWeight: 600}}>scalable web APIs</span>. When I&apos;m not
                            teaching computers to be clever, I&apos;m probably debugging why they
                            decided to be stubborn instead!
                        </motion.p>

                        {/* Fun Fact Box */}
                        <motion.div
                            className="card-glass"
                            style={{ marginBottom: "2rem", padding: "1.2rem", borderLeft: "4px solid var(--color-accent)" }}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <strong style={{ display: "block", marginBottom: "0.5rem" }}>
                                <FaLightbulb style={{ marginRight: "0.5rem", color: "var(--color-accent)", display: "inline" }} />
                                Fun Fact:
                            </strong>
                            <p style={{ marginBottom: 0, color: "var(--color-text-secondary)", fontSize: "0.95rem" }}>
                                I once spent 6 hours debugging a model that wasn&apos;t learning,
                                only to discover I forgot to shuffle my training data. Now I have
                                trust issues with random number generators!
                            </p>
                        </motion.div>

                        {/* Superpowers */}
                        <motion.div
                            style={{ marginBottom: "2rem" }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <div style={{ marginBottom: "1rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <FaTools style={{ color: "var(--color-accent)" }} />
                                My Superpowers
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap" }}>
                                {[
                                    { icon: <BsCpuFill />, text: "Making AI Less Artificial" },
                                    { icon: <BsGearWideConnected />, text: "MLOps Magic" },
                                    { icon: <BsLightningCharge />, text: "Real-time Data Wizardry" },
                                    { icon: <BsStack />, text: "Full-Stack Sorcery" }
                                ].map((skill, index) => (
                                    <div key={index} className="skill-pill">
                                        <span style={{color: "var(--color-primary)"}}>{skill.icon}</span> {skill.text}
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            className="hero-buttons"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                        >
                            <button
                                className="btn-primary-custom"
                                onClick={() => (window.location.href = "#projects")}
                            >
                                <BsRocketTakeoff size={20} />
                                See My Creations
                            </button>
                            <button
                                className="btn-outline-custom"
                                onClick={() => (window.location.href = "#contact")}
                            >
                                <BsCupHot size={20} />
                                Coffee Chat?
                            </button>
                        </motion.div>
                    </div>

                    {/* Right Content - Terminal */}
                    <motion.div
                        className="hero-code-block"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div
                            className="card-glass"
                            style={{
                                padding: "2rem",
                                fontFamily: "'Fira Code', 'Courier New', monospace",
                                position: "relative",
                                overflow: "hidden",
                                minHeight: "300px",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center"
                            }}
                        >
                            {/* Terminal Window Controls */}
                            <div style={{
                                position: "absolute",
                                top: "15px",
                                left: "15px",
                                display: "flex",
                                gap: "8px"
                            }}>
                                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FF5F56" }}></div>
                                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FFBD2E" }}></div>
                                <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#27C93F" }}></div>
                            </div>

                            <div
                                style={{
                                    marginTop: "1.5rem",
                                    textAlign: "left",
                                    fontSize: "0.95rem",
                                    lineHeight: 1.6
                                }}
                            >
                                <div style={{ marginBottom: "0.5rem" }}>
                                    <span style={{ color: "#27C93F" }}>suhaib@suhaiblabs</span>:<span style={{ color: "#4D96FF" }}>~</span>$ python train_awesome_model.py
                                </div>
                                <div style={{ color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                                    Loading datasets... <span style={{color: "#27C93F"}}>Done</span>
                                </div>
                                <div style={{ color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                                    Optimizing neural pathways...
                                </div>
                                <div style={{ marginBottom: "0.5rem" }}>
                                    Epoch 1/10: [=====&gt;..............] loss: 0.4523
                                </div>
                                <div style={{ marginBottom: "0.5rem" }}>
                                    Epoch 5/10: [==========&gt;.........] loss: 0.1205
                                </div>
                                <div style={{ marginBottom: "1rem" }}>
                                    Epoch 10/10: [===================&gt;] loss: 0.0042
                                </div>
                                <div style={{ color: "#27C93F", fontWeight: 600 }}>
                                    Model deployed successfully! 🚀
                                </div>
                                <div style={{ color: "var(--color-accent)", marginTop: "0.5rem" }}>
                                    Accuracy: 99.9%
                                </div>
                                <div style={{ marginTop: "1rem" }}>
                                    <span style={{ color: "#27C93F" }}>suhaib@suhaiblabs</span>:<span style={{ color: "#4D96FF" }}>~</span>$ <span className="cursor-blink">_</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </header>
    );
}
