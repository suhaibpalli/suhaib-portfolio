"use client";

import { useState } from "react";
import {
    FaPython,
    FaReact,
    FaDocker,
    FaGoogle,
    FaGitAlt,
    FaCoffee,
    FaBrain,
    FaFire,
    FaRocket,
    FaTachometerAlt,
    FaStream,
    FaDatabase,
    FaExchangeAlt,
    FaServer,
    FaCloud,
    FaCogs,
    FaRobot,
    FaChartLine,
    FaEye, // <-- Added for Computer Vision
} from "react-icons/fa";
import { BsListUl } from "react-icons/bs";

const mainSkills = [
    { name: "Python (my first love ❤️)", icon: FaPython },
    { name: "TensorFlow", icon: FaBrain },
    { name: "PyTorch", icon: FaFire },
    { name: "XGBoost", icon: FaChartLine },
    { name: "Django", icon: FaRocket },
    { name: "FastAPI", icon: FaTachometerAlt },
    { name: "React", icon: FaReact },
    { name: "Apache Beam", icon: FaStream },
    { name: "BigQuery", icon: FaDatabase },
    { name: "Kafka", icon: FaExchangeAlt },
    { name: "Docker", icon: FaDocker },
    { name: "GCP", icon: FaGoogle },
    { name: "Git (my time machine)", icon: FaGitAlt },
    { name: "Coffee (essential dependency!)", icon: FaCoffee },
];

const skillCategories = [
    {
        title: "AI & Machine Learning",
        icon: FaBrain,
        skills: [
            { name: "TensorFlow", icon: FaBrain },
            { name: "PyTorch", icon: FaFire },
            { name: "scikit-learn", icon: FaCogs },
            { name: "XGBoost", icon: FaChartLine },
            { name: "NLP", icon: FaRobot },
            { name: "Computer Vision", icon: FaEye },
        ],
    },
    {
        title: "Backend & APIs",
        icon: FaServer,
        skills: [
            { name: "Python", icon: FaPython },
            { name: "Django", icon: FaRocket },
            { name: "FastAPI", icon: FaTachometerAlt },
            { name: "PostgreSQL", icon: FaDatabase },
            { name: "MongoDB", icon: FaDatabase },
            { name: "REST APIs", icon: FaServer },
        ],
    },
    {
        title: "Cloud & DevOps",
        icon: FaCloud,
        skills: [
            { name: "GCP", icon: FaGoogle },
            { name: "Docker", icon: FaDocker },
            { name: "Apache Beam", icon: FaStream },
            { name: "Kafka", icon: FaExchangeAlt },
            { name: "CI/CD", icon: FaCogs },
            { name: "MLOps", icon: FaRobot },
        ],
    },
];

export default function Skills() {
    const [showAll, setShowAll] = useState(false);

    return (
        <section style={{ padding: "4rem 0" }}>
            <div className="container-custom">
                <h2 className="section-title">
                    <span style={{ marginRight: "0.75rem" }}>✨</span>Tech Arsenal
                </h2>

                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <p className="lead-muted">
                        Here&apos;s my collection of digital superpowers (a.k.a. the tools that
                        help me turn caffeine into code):
                    </p>
                </div>

                {/* Main Skills Pills */}
                <div className="flex-wrap-center" style={{ marginBottom: "2rem" }}>
                    {mainSkills.map((skill, index) => {
                        const Icon = skill.icon;
                        return (
                            <div key={index} className="skill-pill">
                                <Icon style={{ marginRight: "0.25rem" }} />
                                {skill.name}
                            </div>
                        );
                    })}
                </div>

                {/* Toggle Button */}
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <button
                        className="btn-outline-custom"
                        onClick={() => setShowAll(!showAll)}
                    >
                        <BsListUl />
                        {showAll ? "Hide" : "View"} Complete Skills Breakdown
                    </button>
                </div>

                {/* Detailed Skills */}
                {showAll && (
                    <div className="grid-3-cols">
                        {skillCategories.map((category, index) => {
                            const CategoryIcon = category.icon;
                            return (
                                <div key={index} className="card-dark" style={{ padding: "1rem" }}>
                                    <h6 className="accent" style={{ marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: "bold" }}>
                                        <CategoryIcon />
                                        {category.title}
                                    </h6>
                                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                                        {category.skills.map((skill, idx) => {
                                            const SkillIcon = skill.icon;
                                            return (
                                                <span
                                                    key={idx}
                                                    className="tech-tag"
                                                    style={{
                                                        display: "inline-flex",
                                                        alignItems: "center",
                                                        gap: "0.4rem",
                                                    }}
                                                >
                                                    <SkillIcon style={{ fontSize: "0.9rem" }} />
                                                    {skill.name}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}
