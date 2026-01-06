"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
    FaPython,
    FaReact,
    FaDocker,
    FaGitAlt,
    FaDatabase,
    FaAws,
} from "react-icons/fa";
import {
    SiTensorflow,
    SiPytorch,
    SiDjango,
    SiFastapi,
    SiNextdotjs,
    SiPostgresql,
    SiMongodb,
    SiRedis,
    SiApachekafka,
    SiKubernetes,
    SiGooglecloud,
    SiTypescript,
    SiJavascript,
} from "react-icons/si";
import { BsCpuFill, BsLightningChargeFill } from "react-icons/bs";

const skillCategories = [
    {
        title: "AI & Machine Learning",
        icon: <BsCpuFill />,
        skills: [
            { name: "TensorFlow", icon: <SiTensorflow /> },
            { name: "PyTorch", icon: <SiPytorch /> },
            { name: "scikit-learn", icon: <FaPython /> },
            { name: "XGBoost", icon: <BsCpuFill /> },
            { name: "NLP", icon: <BsCpuFill /> },
            { name: "Computer Vision", icon: <BsCpuFill /> },
        ],
    },
    {
        title: "Backend & APIs",
        icon: <FaDatabase />,
        skills: [
            { name: "Python", icon: <FaPython /> },
            { name: "Django", icon: <SiDjango /> },
            { name: "FastAPI", icon: <SiFastapi /> },
            { name: "PostgreSQL", icon: <SiPostgresql /> },
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "REST APIs", icon: <BsLightningChargeFill /> },
        ],
    },
    {
        title: "Frontend",
        icon: <FaReact />,
        skills: [
            { name: "React", icon: <FaReact /> },
            { name: "Next.js", icon: <SiNextdotjs /> },
            { name: "TypeScript", icon: <SiTypescript /> },
            { name: "JavaScript", icon: <SiJavascript /> },
            { name: "Tailwind CSS", icon: <FaReact /> },
        ],
    },
    {
        title: "Cloud & DevOps",
        icon: <FaDocker />,
        skills: [
            { name: "GCP", icon: <SiGooglecloud /> },
            { name: "AWS", icon: <FaAws /> },
            { name: "Docker", icon: <FaDocker /> },
            { name: "Kubernetes", icon: <SiKubernetes /> },
            { name: "CI/CD", icon: <FaGitAlt /> },
        ],
    },
    {
        title: "Data Engineering",
        icon: <BsLightningChargeFill />,
        skills: [
            { name: "Kafka", icon: <SiApachekafka /> },
            { name: "Apache Beam", icon: <BsLightningChargeFill /> },
            { name: "BigQuery", icon: <SiGooglecloud /> },
            { name: "Redis", icon: <SiRedis /> },
            { name: "Dataflow", icon: <SiGooglecloud /> },
        ],
    },
];

const funSkills = [
    "Python (my first love ❤️)",
    "Coffee (essential dependency!)",
    "Git (my time machine)",
    "Debugging (my cardio)",
];

export default function Skills() {
    const [showAll, setShowAll] = useState(false);

    return (
        <section className="py-20 px-4">
            <div className="container mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-center mb-4 relative"
                >
                    Tech Arsenal
                    <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-20 h-1 bg-accent rounded-full" />
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center text-text-secondary mb-12"
                >
                    Here&apos;s my collection of digital superpowers (a.k.a. the tools that help
                    me turn caffeine into code):
                </motion.p>

                {/* Quick Skills Pills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {funSkills.map((skill, index) => (
                        <span
                            key={index}
                            className="px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-accent/20 hover:border-accent transition-all cursor-default text-sm"
                        >
                            {skill}
                        </span>
                    ))}
                </motion.div>

                {/* Toggle Button */}
                <div className="text-center mb-8">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="px-6 py-3 border border-white/20 rounded-xl hover:border-accent transition-all"
                    >
                        {showAll ? "Hide" : "View"} Complete Skills Breakdown
                    </button>
                </div>

                {/* Detailed Skills */}
                {showAll && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {skillCategories.map((category, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 hover-lift"
                            >
                                <h3 className="text-xl font-bold mb-4 text-accent flex items-center gap-2">
                                    {category.icon}
                                    {category.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1.5 bg-primary/25 border border-primary/40 rounded-lg text-sm flex items-center gap-2 hover:bg-primary/40 transition-colors"
                                        >
                                            {skill.icon}
                                            {skill.name}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </section>
    );
}
