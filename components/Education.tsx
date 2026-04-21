"use client";

import { FaGraduationCap, FaCertificate } from "react-icons/fa";

export default function Education() {
    return (
        <section id="education" style={{ background: "var(--color-accent)" }}>
            <div className="container-custom">
                <div style={{ textAlign: "center" }}>
                    <h2 className="section-title" style={{ background: "#000", color: "#fff" }}>Education & Certs</h2>
                </div>

                <div className="grid-2-cols">
                    {/* Education */}
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                            <div style={{ fontSize: "2.5rem", background: "#fff", padding: "0.5rem", border: "4px solid #000", boxShadow: "4px 4px 0px 0px #000" }}>
                                <FaGraduationCap />
                            </div>
                            <h3 style={{ fontSize: "2rem" }}>Academic</h3>
                        </div>

                        <div className="card-dark" style={{ marginBottom: "1.5rem" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
                                <div>
                                    <h4 style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>B.Tech in Computer Science</h4>
                                    <p style={{ fontWeight: 700, fontSize: "1.1rem" }}>University Name</p>
                                </div>
                                <span className="skill-pill" style={{ background: "#000", color: "#fff" }}>2018 - 2022</span>
                            </div>
                            <p style={{ marginTop: "1rem", fontWeight: 500 }}>
                                Specialization in Artificial Intelligence and Machine Learning. Graduated with First Class Honors.
                            </p>
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                            <div style={{ fontSize: "2.5rem", background: "var(--color-primary)", padding: "0.5rem", border: "4px solid #000", boxShadow: "4px 4px 0px 0px #000" }}>
                                <FaCertificate />
                            </div>
                            <h3 style={{ fontSize: "2rem" }}>Certifications</h3>
                        </div>

                        <div className="card-dark" style={{ marginBottom: "1.5rem" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
                                <div>
                                    <h4 style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>Google Cloud Professional</h4>
                                    <p style={{ fontWeight: 700, fontSize: "1.1rem" }}>Machine Learning Engineer</p>
                                </div>
                                <span className="skill-pill" style={{ background: "#000", color: "#fff" }}>2023</span>
                            </div>
                        </div>

                        <div className="card-dark">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
                                <div>
                                    <h4 style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}>DeepLearning.AI</h4>
                                    <p style={{ fontWeight: 700, fontSize: "1.1rem" }}>TensorFlow Developer Certificate</p>
                                </div>
                                <span className="skill-pill" style={{ background: "#000", color: "#fff" }}>2022</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
