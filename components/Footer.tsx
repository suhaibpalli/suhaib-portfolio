"use client";

import { FaHeart, FaCoffee, FaBug, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container-custom">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", alignItems: "center" }}>
                    {/* Left Side */}
                    <div style={{ textAlign: "left" }}>
                        <p style={{ color: "var(--color-text-secondary)", marginBottom: "0.5rem" }}>
                            © 2025 SuhaibLabs - Crafted with{" "}
                            <FaHeart style={{ display: "inline", color: "#ef4444" }} />, powered by{" "}
                            <FaCoffee style={{ display: "inline", color: "var(--color-accent)" }} />, and debugged with{" "}
                            <FaBug style={{ display: "inline", color: "#22c55e" }} />
                        </p>
                        <small style={{ color: "var(--color-text-muted)" }}>
                            &ldquo;Any sufficiently advanced technology is indistinguishable from
                            magic.&rdquo; - Arthur C. Clarke
                        </small>
                    </div>

                    {/* Right Side - Social Links */}
                    <div style={{ textAlign: "right" }}>
                        <div style={{ display: "flex", justifyContent: "flex-end", gap: "1.5rem" }}>
                            <a
                                href="https://github.com/suhaibpalli"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover-accent"
                                style={{ color: "var(--color-text-muted)", fontSize: "1.25rem" }}
                                title="GitHub"
                            >
                                <FaGithub />
                            </a>
                            <a
                                href="https://linkedin.com/in/muhammed-suhaib-07682b150"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover-accent"
                                style={{ color: "var(--color-text-muted)", fontSize: "1.25rem" }}
                                title="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>
                            <a
                                href="mailto:suhaib.palli@gmail.com"
                                className="hover-accent"
                                style={{ color: "var(--color-text-muted)", fontSize: "1.25rem" }}
                                title="Email"
                            >
                                <FaEnvelope />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
