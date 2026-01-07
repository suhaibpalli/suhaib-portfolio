"use client";

import { FaLightbulb, FaHandshake, FaShieldAlt, FaUsers } from "react-icons/fa";

const features = [
    {
        icon: FaLightbulb,
        title: "Creative Problem Solving",
        description: "I turn complex problems into elegant solutions.",
    },
    {
        icon: FaHandshake,
        title: "Reliable Partnership",
        description: "I'm your long-term tech companion who actually responds to messages!",
    },
    {
        icon: FaShieldAlt,
        title: "Quality Guarantee",
        description: "If you're not happy with the results, I'll refund your deposit.",
    },
    {
        icon: FaUsers,
        title: "User-First Approach",
        description: "I build things that real humans can actually use.",
    },
];

export default function WhyChooseMe() {
    return (
        <section style={{ padding: "4rem 0" }}>
            <div className="container-custom">
                <h2 className="section-title">
                    <span style={{ marginRight: "0.75rem" }}>⭐</span>Why Work With Me?
                </h2>

                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <p className="lead-muted">
                        Besides my charming personality and excellent coffee-making skills,
                        here&apos;s what I bring to the table:
                    </p>
                </div>

                <div className="grid-4-cols">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div key={index} className="card-dark" style={{ padding: "1.5rem", textAlign: "center", height: "100%" }}>
                                <div
                                    style={{
                                        marginBottom: "1rem",
                                        display: "flex",
                                        justifyContent: "center",
                                        alignItems: "center",
                                    }}
                                >
                                    <Icon style={{ color: "var(--color-accent)", fontSize: "3rem" }} />
                                </div>
                                <h5 className="accent" style={{ fontSize: "1.1rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
                                    {feature.title}
                                </h5>
                                <p style={{ color: "var(--color-text-secondary)", fontSize: "0.875rem" }}>
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
