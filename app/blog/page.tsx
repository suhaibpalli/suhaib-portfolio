"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaBookOpen, FaArrowRight } from "react-icons/fa";

export default function Blog() {
    const posts = [
        {
            title: "Optimizing Inference Latency for Edge Devices",
            excerpt: "Learn how to squeeze every ounce of performance out of edge devices using TensorRT and custom C++ operators.",
            date: "October 12, 2024",
            tags: ["Machine Learning", "Edge AI", "C++"],
            readTime: "8 min read",
        },
        {
            title: "Building Real-time Data Pipelines with Apache Kafka",
            excerpt: "A deep dive into setting up a robust, fault-tolerant event streaming platform that handles millions of events per second.",
            date: "September 05, 2024",
            tags: ["Data Engineering", "Kafka", "Architecture"],
            readTime: "12 min read",
        },
        {
            title: "Why I Switched from Django to FastAPI for Microservices",
            excerpt: "Exploring the benefits of async Python, Pydantic validation, and auto-generated OpenAPI docs in modern backend development.",
            date: "August 18, 2024",
            tags: ["Python", "FastAPI", "Backend"],
            readTime: "6 min read",
        },
        {
            title: "The Neo-Brutalism Trend in Web Design",
            excerpt: "How harsh borders, bright colors, and strong typography are making a comeback in modern user interfaces.",
            date: "July 22, 2024",
            tags: ["Design", "UI/UX", "CSS"],
            readTime: "5 min read",
        }
    ];

    return (
        <>
            <Navbar />
            <main style={{ paddingTop: "8rem", minHeight: "100vh" }}>
                <div className="container-custom">
                    <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                        <h1 className="section-title">
                            <FaBookOpen style={{ display: "inline", marginRight: "1rem" }} />
                            Blog & Findings
                        </h1>
                        <p style={{ fontSize: "1.2rem", fontWeight: 500, maxWidth: "600px", margin: "0 auto", padding: "1rem", background: "var(--color-primary)", border: "4px solid #000", boxShadow: "6px 6px 0px 0px #000" }}>
                            Thoughts, learnings, and experiments in Machine Learning, Software Engineering, and Design.
                        </p>
                    </div>

                    <div className="grid-2-cols" style={{ marginBottom: "6rem" }}>
                        {posts.map((post, index) => (
                            <div key={index} className="card-dark" style={{ display: "flex", flexDirection: "column", background: index % 2 === 0 ? "#fff" : "var(--color-accent)" }}>
                                <div style={{ marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
                                    <span style={{ fontWeight: 800, textTransform: "uppercase" }}>{post.date}</span>
                                    <span className="skill-pill" style={{ background: "#000", color: "#fff", border: "2px solid #000" }}>{post.readTime}</span>
                                </div>
                                <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>{post.title}</h2>
                                <p style={{ fontSize: "1.1rem", fontWeight: 500, marginBottom: "2rem", flexGrow: 1 }}>
                                    {post.excerpt}
                                </p>
                                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
                                    {post.tags.map((tag, i) => (
                                        <span key={i} className="tech-tag" style={{ background: "var(--color-bg)", border: "2px solid #000" }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <button className="btn-primary-custom" style={{ alignSelf: "flex-start", background: "#000", color: "#fff" }}>
                                    Read Article <FaArrowRight />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
