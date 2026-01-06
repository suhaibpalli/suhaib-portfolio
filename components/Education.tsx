"use client";

import { FaUniversity, FaCertificate, FaTrophy } from "react-icons/fa";
import { BsAwardFill, BsPatchCheckFill } from "react-icons/bs";

export default function Education() {
    return (
        <section style={{ padding: "4rem 0" }}>
            <div className="container-custom">
                <h2 className="section-title">
                    <span style={{ marginRight: "0.75rem" }}>🎓</span>Academic Adventures
                </h2>

                <div className="grid-2-cols">
                    {/* Education Card */}
                    <div className="card-dark" style={{ padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column" }}>
                        <h5 className="accent" style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1.25rem", fontWeight: "bold" }}>
                            <FaUniversity />
                            Education
                        </h5>
                        <div style={{ flexGrow: 1 }}>
                            <h6 style={{ fontSize: "1.1rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                                Bachelor of Engineering - Computer Science
                            </h6>
                            <p style={{ color: "var(--color-text-secondary)", marginBottom: "0.25rem" }}>
                                Meenakshi College of Engineering
                            </p>
                            <p style={{ color: "var(--color-text-secondary)", marginBottom: "1rem" }}>
                                GPA: 8.6/10 (2021-2025)
                            </p>
                        </div>
                        <small style={{ color: "var(--color-text-muted)" }}>
                            Where I learned that &ldquo;It works on my machine&rdquo; is not an acceptable
                            excuse in production! <span style={{ fontSize: "1.25rem" }}>🎓</span>
                        </small>
                    </div>

                    {/* Certifications Card */}
                    <div className="card-dark" style={{ padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column" }}>
                        <h5 className="accent" style={{ marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "1.25rem", fontWeight: "bold" }}>
                            <FaCertificate />
                            Certifications & Awards
                        </h5>
                        <ul className="space-y-3" style={{ listStyle: "none", padding: 0, flexGrow: 1 }}>
                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <BsAwardFill style={{ color: "#eab308", flexShrink: 0 }} />
                                <strong>Coding Excellence Award</strong> (2023)
                            </li>
                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <BsPatchCheckFill style={{ color: "#22c55e", flexShrink: 0 }} />
                                Web Development Certified (AspiraSys)
                            </li>
                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <BsPatchCheckFill style={{ color: "#22c55e", flexShrink: 0 }} />
                                AI/ML Certification (IBM)
                            </li>
                            <li style={{ color: "var(--color-text-secondary)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <FaTrophy style={{ color: "#eab308", flexShrink: 0 }} />
                                Multiple Competitive Programming Awards
                            </li>
                        </ul>
                        <small style={{ color: "var(--color-text-muted)", marginTop: "1rem" }}>
                            Proof that I occasionally know what I&apos;m doing!{" "}
                            <span style={{ fontSize: "1.25rem" }}>🏆</span>
                        </small>
                    </div>
                </div>
            </div>
        </section>
    );
}
