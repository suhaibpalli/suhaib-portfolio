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
import { BsListUl } from "react-icons/bs";
import { TbBrandSocketIo, TbApi } from "react-icons/tb";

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
    <section id="skills" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <HiSparkles style={{ marginRight: "0.75rem", display: "inline" }} />
          Tech Arsenal
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Here's my collection of digital superpowers (a.k.a. the tools that
            help me turn caffeine into code)
          </p>
        </div>

        <div className="flex-wrap-center" style={{ marginBottom: "2rem" }}>
          {topSkills.map((skill, index) => {
            const Icon = TechIcons[skill.name] || FaServer;
            return (
              <div key={index} className="skill-pill">
                <Icon style={{ fontSize: "1.2rem" }} />
                {skill.label}
              </div>
            );
          })}
        </div>

        <div style={{ marginBottom: "2rem" }}>
          <div className="fun-fact">
            <p style={{ color: "var(--color-text-secondary)", marginBottom: 0 }}>
              <SiPython style={{ display: "inline", marginRight: "0.5rem", color: "#3776ab" }} />
              <strong>Pro Tip:</strong> I've been coding for so long, I
              sometimes dream in Python. My therapist says this is normal for
              developers. My therapist also codes in Python.
            </p>
          </div>
        </div>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <button
            className="btn-outline-custom"
            onClick={() => setShowAll(!showAll)}
          >
            <BsListUl />
            {showAll ? "Hide" : "View"} Complete Skills Breakdown
          </button>
        </div>

        {showAll && (
          <>
            <div className="grid-3-cols">
              {skillCategories.map((category, index) => {
                const CategoryIcon = category.icon;
                return (
                  <div
                    key={index}
                    className="card-dark"
                    style={{ padding: "1.5rem" }}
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
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: "2rem" }}>
              <div className="card-dark" style={{ padding: "1.5rem" }}>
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
                          background: "rgba(254, 167, 6, 0.25)",
                          borderColor: "rgba(254, 167, 6, 0.4)",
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
          </>
        )}
      </div>
    </section>
  );
}
