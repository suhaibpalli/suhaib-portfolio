"use client";

import {
    FaEnvelope,
    FaPhone,
    FaLinkedin,
    FaMapMarkerAlt,
    FaRocket,
    FaPaperPlane,
    FaCoffee,
    FaGithub,
} from "react-icons/fa";

export default function Contact() {
    return (
        <section id="contact" style={{ padding: "4rem 0" }}>
            <div className="container-custom">
                <h2 className="section-title">
                    <span style={{ marginRight: "0.75rem" }}>☕</span>Let&apos;s Chat!
                </h2>

                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <p className="lead-muted">
                        Ready to build something awesome together? Whether you need AI magic,
                        web wizardry, or just want to discuss debugging at 2 AM, I&apos;m here for it!
                    </p>
                    <p style={{ color: "var(--color-text-secondary)", marginTop: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                        <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <FaMapMarkerAlt className="accent" />
                        </span>
                        Based in Chennai, Tamil Nadu (but available globally!)
                    </p>
                </div>

                {/* Contact Cards */}
                <div className="grid-3-cols" style={{ maxWidth: "900px", margin: "0 auto" }}>
                    {/* Email */}
                    <div className="contact-item" style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <span style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%" }}>
                            <FaEnvelope style={{ color: "var(--color-accent)", fontSize: "2.5rem", marginBottom: "1rem" }} />
                        </span>
                        <h6 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.25rem", textAlign: "center" }}>Email Me</h6>
                        <a href="mailto:suhaib.palli@gmail.com" className="accent" style={{ textDecoration: "none", textAlign: "center" }}>
                            suhaib.palli@gmail.com
                        </a>
                        <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem", marginTop: "0.5rem", textAlign: "center" }}>
                            I promise to reply faster than government bureaucracy!
                        </p>
                    </div>

                    {/* Phone */}
                    <div className="contact-item" style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <span style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%" }}>
                            <FaPhone style={{ color: "var(--color-accent)", fontSize: "2.5rem", marginBottom: "1rem" }} />
                        </span>
                        <h6 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.25rem", textAlign: "center" }}>Call Me</h6>
                        <a href="tel:+919150448003" className="accent" style={{ textDecoration: "none", textAlign: "center" }}>
                            +91 9150448003
                        </a>
                        <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem", marginTop: "0.5rem", textAlign: "center" }}>
                            Best hours: 9 AM - 9 PM
                        </p>
                    </div>

                    {/* LinkedIn */}
                    <div className="contact-item" style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <span style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%" }}>
                            <FaLinkedin style={{ color: "var(--color-accent)", fontSize: "2.5rem", marginBottom: "1rem" }} />
                        </span>
                        <h6 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.25rem", textAlign: "center" }}>LinkedIn</h6>
                        <a
                            href="https://linkedin.com/in/muhammed-suhaib-07682b150"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="accent"
                            style={{ textDecoration: "none", textAlign: "center" }}
                        >
                            Connect with me
                        </a>
                        <p style={{ color: "var(--color-text-muted)", fontSize: "0.875rem", marginTop: "0.5rem", textAlign: "center" }}>
                            Where I pretend to be professional 😄
                        </p>
                    </div>
                </div>

                {/* Ready for Liftoff CTA */}
                <div style={{ marginTop: "3rem" }}>
                    <div className="fun-fact">
                        <h5 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
                            <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <FaRocket style={{ color: "var(--color-accent)" }} />
                            </span>
                            Ready for Liftoff?
                        </h5>
                        <p style={{ color: "var(--color-text-secondary)", marginBottom: "1.5rem" }}>
                            I&apos;m currently available for exciting projects, technical consulting,
                            and code reviews. Bonus points if your project involves solving
                            interesting problems!
                        </p>
                        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1rem" }}>
                            <a
                                href="mailto:suhaib.palli@gmail.com?subject=Start%20a%20Project"
                                className="btn-primary-custom"
                                style={{ fontSize: "1.1rem", padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}
                            >
                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <FaPaperPlane />
                                </span>
                                Start a Project
                            </a>
                            <a
                                href="mailto:suhaib.palli@gmail.com?subject=Coffee%20Chat"
                                className="btn-outline-custom"
                                style={{ fontSize: "1.1rem", padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}
                            >
                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <FaCoffee />
                                </span>
                                Coffee Chat
                            </a>
                            <a
                                href="https://github.com/suhaibpalli"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline-custom"
                                style={{ fontSize: "1.1rem", padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}
                            >
                                <span style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <FaGithub />
                                </span>
                                Check My Code
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
