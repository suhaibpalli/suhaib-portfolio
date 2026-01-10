"use client";

import { useState } from "react";
import { skills } from "@/lib/data";
import {
  FaDatabase,
  FaCloud,
  FaBrain,
  FaServer,
  FaCoffee,
} from "react-icons/fa";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiPostgresql,
  SiFastapi,
  SiDjango,
  SiNextdotjs,
  SiReact,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiApachekafka,
  SiGooglecloud,
  SiDocker,
  SiNginx,
  SiLinux,
  SiMongodb,
  SiRedis,
  SiGit,
} from "react-icons/si";
import { HiSparkles } from "react-icons/hi";
import { BsListUl, BsChevronUp } from "react-icons/bs";
import { TbBrandSocketIo, TbApi } from "react-icons/tb";
import { motion, AnimatePresence } from "framer-motion";

// Icon mapping for tech skills
const TechIcons: { [key: string]: any } = {
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "C++": SiCplusplus,
  Java: FaCoffee, // ☕ Java = Coffee!
  SQL: FaDatabase,
  FastAPI: SiFastapi,
  Django: SiDjango,
  "Next.js": SiNextdotjs,
  React: SiReact,
  "REST APIs": TbApi,
  WebSockets: TbBrandSocketIo,
  LiveKit: FaServer,
  TensorFlow: SiTensorflow,
  PyTorch: SiPytorch,
  "scikit-learn": SiScikitlearn,
  XGBoost: FaBrain,
  LangChain: FaBrain,
  "LLM APIs": FaBrain,
  Kafka: SiApachekafka,
  "Apache Beam": FaServer,
  "Google Dataflow": SiGooglecloud,
  BigQuery: SiGooglecloud,
  Protobuf: FaServer,
  "Redis Streams": SiRedis,
  GCP: SiGooglecloud,
  Docker: SiDocker,
  "CI/CD": FaServer,
  "Cloud Run": SiGooglecloud,
  Nginx: SiNginx,
  Linux: SiLinux,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Redis: SiRedis,
  Pinecone: FaDatabase,
  Git: SiGit,
  Coffee: FaCoffee,
  "Stack Overflow": FaServer,
};

const skillCategories = [
  {
    title: "Languages & Core",
    icon: SiPython,
    skills: skills.languages,
    color: "#3776ab",
  },
  {
    title: "Web Frameworks & APIs",
    icon: FaServer,
    skills: skills.webFrameworks,
    color: "#61dafb",
  },
  {
    title: "AI/ML & Data Science",
    icon: FaBrain,
    skills: skills.mlFrameworks,
    color: "#ff6f00",
  },
  {
    title: "Data Engineering & Streaming",
    icon: FaDatabase,
    skills: skills.dataEngineering,
    color: "#4285f4",
  },
  {
    title: "Cloud & DevOps",
    icon: FaCloud,
    skills: skills.cloudDevOps,
    color: "#ea4335",
  },
  {
    title: "Databases & Storage",
    icon: FaDatabase,
    skills: skills.databases,
    color: "#00758f",
  },
];

export default function Skills() {
  const [showAll, setShowAll] = useState(false);

  const topSkills = [
    { name: "Python", label: "Python (my first love)" },
    { name: "FastAPI", label: "FastAPI" },
    { name: "Django", label: "Django" },
    { name: "React", label: "React/Next.js" },
    { name: "TensorFlow", label: "TensorFlow" },
    { name: "PyTorch", label: "PyTorch" },
    { name: "Kafka", label: "Apache Kafka" },
    { name: "Apache Beam", label: "Apache Beam" },
    { name: "Docker", label: "Docker" },
    { name: "GCP", label: "GCP" },
    { name: "PostgreSQL", label: "PostgreSQL" },
    { name: "Git", label: "Git (time machine)" },
    { name: "Coffee", label: "Coffee (essential!)" },
  ];

  return (
    <section id="skills" style={{ padding: "6rem 0" }}>
      <div className="container-custom">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="section-title">
            <HiSparkles style={{ marginRight: "0.75rem", display: "inline" }} />
            Tech Arsenal
            </h2>

            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="lead-muted" style={{ maxWidth: "700px", margin: "0 auto" }}>
                Here's my collection of digital superpowers (a.k.a. the tools that
                help me turn caffeine into code)
            </p>
            </div>
        </motion.div>

        <motion.div
            className="flex-wrap-center"
            style={{ marginBottom: "3rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
          {topSkills.map((skill, index) => {
            const Icon = TechIcons[skill.name] || FaServer;
            return (
              <motion.div
                key={index}
                className="skill-pill"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Icon style={{ fontSize: "1.2rem", color: "var(--color-primary)" }} />
                {skill.label}
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
            style={{ marginBottom: "3rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="card-glass" style={{
                background: "linear-gradient(45deg, rgba(var(--color-primary-rgb), 0.05), rgba(var(--color-accent-rgb), 0.05))",
                padding: "1.5rem",
                textAlign: "center",
                border: "1px dashed var(--color-border)"
          }}>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: 0 }}>
              <SiPython style={{ display: "inline", marginRight: "0.5rem", color: "#3776ab" }} />
              <strong>Pro Tip:</strong> I've been coding for so long, I
              sometimes dream in Python. My therapist says this is normal for
              developers. My therapist also codes in Python.
            </p>
          </div>
        </motion.div>

        <motion.div
            style={{ textAlign: "center", marginBottom: "2rem" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
          <button
            className="btn-outline-custom"
            onClick={() => setShowAll(!showAll)}
            style={{ borderRadius: "2rem", padding: "0.8rem 2rem" }}
          >
            {showAll ? <BsChevronUp /> : <BsListUl />}
            {showAll ? "Hide" : "View"} Complete Skills Breakdown
          </button>
        </motion.div>

        <AnimatePresence>
        {showAll && (
          <motion.div
            initial={{ height: 0, opacity: 0, overflow: "hidden" }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid-3-cols">
              {skillCategories.map((category, index) => {
                const CategoryIcon = category.icon;
                return (
                  <motion.div
                    key={index}
                    className="card-glass"
                    style={{ padding: "1.5rem" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <h6
                      className="accent"
                      style={{
                        marginBottom: "1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontWeight: "bold",
                        fontSize: "1.1rem",
                      }}
                    >
                      <CategoryIcon style={{ color: category.color }} />
                      {category.title}
                    </h6>
                    <div
                      style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
                    >
                      {category.skills.map((skill: any, idx: number) => {
                        const SkillIcon = TechIcons[skill.name] || FaServer;
                        return (
                          <span
                            key={idx}
                            className="tech-tag"
                            title={skill.label || skill.name}
                          >
                            <SkillIcon style={{ marginRight: "0.25rem", display: "inline" }} />
                            {skill.name}
                          </span>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div style={{ marginTop: "2rem" }}>
              <div className="card-glass" style={{ padding: "1.5rem", border: "1px solid rgba(254, 167, 6, 0.3)" }}>
                <h6
                  className="accent"
                  style={{
                    marginBottom: "1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    fontWeight: "bold",
                    fontSize: "1.1rem",
                  }}
                >
                  <FaCoffee style={{ color: "#FEA706" }} />
                  Essential Dependencies (Non-negotiable)
                </h6>
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
                >
                  {skills.essentials.map((skill: any, idx: number) => {
                    const EssentialIcon = TechIcons[skill.name] || FaServer;
                    return (
                      <span
                        key={idx}
                        className="tech-tag"
                        title={skill.label}
                        style={{
                          background: "rgba(254, 167, 6, 0.15)",
                          borderColor: "rgba(254, 167, 6, 0.3)",
                          color: "var(--color-accent)"
                        }}
                      >
                        <EssentialIcon style={{ marginRight: "0.25rem", display: "inline" }} />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
                <p
                  style={{
                    color: "var(--color-text-muted)",
                    fontSize: "0.875rem",
                    marginTop: "1rem",
                    marginBottom: 0,
                  }}
                >
                  These are the real MVPs. Without them, this whole operation
                  falls apart faster than my diet on Friday night.
                </p>
              </div>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
}
