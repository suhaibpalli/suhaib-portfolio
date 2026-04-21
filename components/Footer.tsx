"use client";

import { FaHeart, FaCoffee, FaBug, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="footer" style={{ borderTop: "4px solid #000", background: "var(--color-bg)", padding: "4rem 0" }}>
            <div className="container-custom">
                {/* CHANGED: Use CSS class instead of inline grid */}
                <div className="footer-grid">
                    {/* Left Side */}
                    <div className="footer-left">
                        <p style={{ color: "#000", marginBottom: "0.5rem", fontWeight: 700, fontSize: "1.2rem", textTransform: "uppercase" }}>
                            © 2025 SuhaibLabs - Crafted with{" "}
                            <FaHeart style={{ display: "inline", color: "#FF5722" }} />, powered by{" "}
                            <FaCoffee style={{ display: "inline", color: "var(--color-accent)" }} />, and debugged with{" "}
                            <FaBug style={{ display: "inline", color: "#00E5FF" }} />
                        </p>
                        <small style={{ color: "#222", fontWeight: 700, display: "inline-block", padding: "0.5rem", background: "var(--color-accent)", border: "2px solid #000", boxShadow: "4px 4px 0px 0px #000", marginTop: "1rem" }}>
                            &ldquo;Any sufficiently advanced technology is indistinguishable from
                            magic.&rdquo; - Arthur C. Clarke
                        </small>
                    </div>

                    {/* Right Side - Social Links */}
                    <div className="footer-right">
                        <div className="footer-social" style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
                            <a
                                href="https://github.com/suhaibpalli"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="brutalist-hover"
                                style={{ color: "#000", fontSize: "1.5rem", background: "#fff", border: "4px solid #000", padding: "0.5rem", boxShadow: "4px 4px 0px 0px #000" }}
                                title="GitHub"
                            >
                                <FaGithub />
                            </a>
                            <a
                                href="https://linkedin.com/in/muhammed-suhaib-07682b150"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="brutalist-hover"
                                style={{ color: "#000", fontSize: "1.5rem", background: "var(--color-primary)", border: "4px solid #000", padding: "0.5rem", boxShadow: "4px 4px 0px 0px #000" }}
                                title="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>
                            <a
                                href="mailto:suhaib.palli@gmail.com"
                                className="brutalist-hover"
                                style={{ color: "#000", fontSize: "1.5rem", background: "var(--color-accent)", border: "4px solid #000", padding: "0.5rem", boxShadow: "4px 4px 0px 0px #000" }}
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
