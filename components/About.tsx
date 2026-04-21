"use client";

import { FaCode, FaServer, FaBrain } from "react-icons/fa";

export default function About() {
    return (
        <section id="about">
            <div className="container-custom">
                <div style={{ textAlign: "center" }}>
                    <h2 className="section-title">About Me</h2>
                </div>

                <div className="grid-2-cols" style={{ alignItems: "center" }}>
                    {/* Text Content */}
                    <div>
                        <div className="card-dark" style={{ marginBottom: "2rem" }}>
                            <h3 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
                                Bridging <span style={{ color: "var(--color-primary)" }}>ML</span> & <span style={{ color: "var(--color-accent)" }}>Engineering</span>
                            </h3>
                            <p style={{ fontSize: "1.1rem", marginBottom: "1rem", fontWeight: 500 }}>
                                Hello! I'm Muhammed Suhaib, a software engineer who speaks both Python (for making things smart) and TypeScript (for making things look good).
                            </p>
                            <p style={{ fontSize: "1.1rem", fontWeight: 500 }}>
                                My journey started with a fascination for how data can solve real-world problems. Today, I build end-to-end systems that don't just sit in Jupyter notebooks, but actually serve users in production. Whether it's setting up Kafka streams, fine-tuning neural networks, or building reactive UIs, I love owning the entire product lifecycle.
                            </p>
                        </div>

                        <div className="fun-fact">
                            <strong>Current Obsession:</strong> Optimizing inference latency for real-time applications and exploring the limits of edge AI.
                        </div>
                    </div>

                    {/* Features/Highlights */}
                    <div className="flex-col gap-6">
                        <div className="card-dark" style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                            <div style={{ background: "var(--color-primary)", padding: "1rem", border: "4px solid #000", boxShadow: "4px 4px 0px 0px #000", fontSize: "2rem" }}>
                                <FaBrain />
                            </div>
                            <div>
                                <h4 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Machine Learning</h4>
                                <p style={{ fontWeight: 500 }}>Developing and deploying predictive models, NLP systems, and computer vision pipelines that work in the real world.</p>
                            </div>
                        </div>

                        <div className="card-dark" style={{ display: "flex", alignItems: "flex-start", gap: "1rem", transform: "translateX(-20px)" }}>
                            <div style={{ background: "var(--color-accent)", padding: "1rem", border: "4px solid #000", boxShadow: "4px 4px 0px 0px #000", fontSize: "2rem" }}>
                                <FaServer />
                            </div>
                            <div>
                                <h4 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Backend Architecture</h4>
                                <p style={{ fontWeight: 500 }}>Designing robust, scalable microservices and data pipelines using Django, FastAPI, Kafka, and GCP.</p>
                            </div>
                        </div>

                        <div className="card-dark" style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                            <div style={{ background: "#fff", padding: "1rem", border: "4px solid #000", boxShadow: "4px 4px 0px 0px #000", fontSize: "2rem" }}>
                                <FaCode />
                            </div>
                            <div>
                                <h4 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>Frontend Engineering</h4>
                                <p style={{ fontWeight: 500 }}>Crafting intuitive, responsive user interfaces with React and Next.js to bring data insights to life.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
