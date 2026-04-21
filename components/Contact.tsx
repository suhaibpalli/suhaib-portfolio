"use client";

import { FaEnvelope, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
    return (
        <section id="contact" style={{ background: "var(--color-bg)" }}>
            <div className="container-custom">
                <div style={{ textAlign: "center" }}>
                    <h2 className="section-title">Get In Touch</h2>
                </div>

                <div className="grid-2-cols" style={{ alignItems: "stretch" }}>
                    {/* Contact Info */}
                    <div className="card-dark" style={{ background: "var(--color-primary)", color: "#000", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <div>
                            <h3 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Let's Build Something Cool</h3>
                            <p style={{ fontSize: "1.2rem", fontWeight: 500, marginBottom: "2rem" }}>
                                Whether you have a question, a project idea, or just want to chat about the latest ML models, I'm always open to talking!
                            </p>

                            <div className="flex-col gap-6" style={{ marginBottom: "2rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                    <div style={{ fontSize: "1.5rem", background: "#fff", padding: "0.5rem", border: "2px solid #000", boxShadow: "2px 2px 0px 0px #000" }}>
                                        <FaEnvelope />
                                    </div>
                                    <a href="mailto:suhaib.palli@gmail.com" style={{ fontSize: "1.2rem", fontWeight: 700, color: "#000", textDecoration: "underline" }}>
                                        suhaib.palli@gmail.com
                                    </a>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                    <div style={{ fontSize: "1.5rem", background: "#fff", padding: "0.5rem", border: "2px solid #000", boxShadow: "2px 2px 0px 0px #000" }}>
                                        <FaMapMarkerAlt />
                                    </div>
                                    <span style={{ fontSize: "1.2rem", fontWeight: 700 }}>
                                        Chennai, India (Remote worldwide)
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="contact-buttons">
                            <a href="https://linkedin.com/in/muhammed-suhaib-07682b150" target="_blank" rel="noopener noreferrer" className="btn-outline-custom" style={{ background: "#fff" }}>
                                <FaLinkedin /> LinkedIn
                            </a>
                            <a href="https://github.com/suhaibpalli" target="_blank" rel="noopener noreferrer" className="btn-outline-custom" style={{ background: "#fff" }}>
                                <FaGithub /> GitHub
                            </a>
                        </div>
                    </div>

                    {/* Contact Form Placeholder */}
                    <div className="card-dark">
                        <h3 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>Send a Message</h3>
                        <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }} onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label style={{ display: "block", fontWeight: 700, marginBottom: "0.5rem" }}>Name</label>
                                <input type="text" placeholder="John Doe" style={{ width: "100%", padding: "1rem", border: "4px solid #000", background: "var(--color-bg)", fontSize: "1rem", fontWeight: 500, boxShadow: "4px 4px 0px 0px #000" }} />
                            </div>
                            <div>
                                <label style={{ display: "block", fontWeight: 700, marginBottom: "0.5rem" }}>Email</label>
                                <input type="email" placeholder="john@example.com" style={{ width: "100%", padding: "1rem", border: "4px solid #000", background: "var(--color-bg)", fontSize: "1rem", fontWeight: 500, boxShadow: "4px 4px 0px 0px #000" }} />
                            </div>
                            <div>
                                <label style={{ display: "block", fontWeight: 700, marginBottom: "0.5rem" }}>Message</label>
                                <textarea placeholder="Hello, I'd like to talk about..." rows={4} style={{ width: "100%", padding: "1rem", border: "4px solid #000", background: "var(--color-bg)", fontSize: "1rem", fontWeight: 500, boxShadow: "4px 4px 0px 0px #000", resize: "vertical" }}></textarea>
                            </div>
                            <button type="submit" className="btn-primary-custom" style={{ alignSelf: "flex-start", marginTop: "0.5rem" }}>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
