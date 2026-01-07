"use client";

import { useState } from "react";
import { skills } from "@/lib/data";
import {
  FaPython,
  FaReact,
  FaDocker,
  FaGoogle,
  FaDatabase,
  FaCloud,
  FaBrain,
  FaServer,
  FaCoffee,
} from "react-icons/fa";
import { BsListUl } from "react-icons/bs";

const skillCategories = [
  {
    title: "Languages & Core",
    icon: FaPython,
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

  // Top skills for quick view - with humor!
  const topSkills = [
    { name: "Python", label: "Python (my first love)", icon: "🐍" },
    { name: "FastAPI", label: "FastAPI", icon: "⚡" },
    { name: "Django", label: "Django", icon: "🎸" },
    { name: "React/Next.js", label: "React/Next.js", icon: "⚛️" },
    { name: "TensorFlow", label: "TensorFlow", icon: "🧠" },
    { name: "PyTorch", label: "PyTorch", icon: "🔥" },
    { name: "Kafka", label: "Apache Kafka", icon: "📡" },
    { name: "Apache Beam", label: "Apache Beam", icon: "🌊" },
    { name: "Docker", label: "Docker", icon: "🐳" },
    { name: "GCP", label: "GCP", icon: "☁️" },
    { name: "PostgreSQL", label: "PostgreSQL", icon: "🐘" },
    { name: "Git", label: "Git (time machine)", icon: "🕰️" },
    { name: "Coffee", label: "Coffee (essential!)", icon: "☕" },
  ];

  return (
    <section id="skills" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <span style={{ marginRight: "0.75rem" }}>✨</span>Tech Arsenal
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Here's my collection of digital superpowers (a.k.a. the tools that
            help me turn caffeine into code)
          </p>
        </div>

        {/* Top Skills Pills - With Humor! */}
        <div className="flex-wrap-center" style={{ marginBottom: "2rem" }}>
          {topSkills.map((skill, index) => (
            <div key={index} className="skill-pill">
              <span style={{ fontSize: "1.2rem" }}>{skill.icon}</span>
              {skill.label}
            </div>
          ))}
        </div>

        {/* Fun Fact About Skills */}
        <div style={{ marginBottom: "2rem" }}>
          <div className="fun-fact">
            <p style={{ color: "var(--color-text-secondary)", marginBottom: 0 }}>
              💡 <strong>Pro Tip:</strong> I've been coding for so long, I
              sometimes dream in Python. My therapist says this is normal for
              developers. My therapist also codes in Python. 🐍
            </p>
          </div>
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
                      {category.skills.map((skill: any, idx: number) => (
                        <span
                          key={idx}
                          className="tech-tag"
                          title={skill.label || skill.name}
                        >
                          {skill.icon && (
                            <span style={{ marginRight: "0.25rem" }}>
                              {skill.icon}
                            </span>
                          )}
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Essential Dependencies Section */}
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
                  {skills.essentials.map((skill: any, idx: number) => (
                    <span
                      key={idx}
                      className="tech-tag"
                      title={skill.label}
                      style={{
                        background: "rgba(254, 167, 6, 0.25)",
                        borderColor: "rgba(254, 167, 6, 0.4)",
                      }}
                    >
                      {skill.icon && (
                        <span style={{ marginRight: "0.25rem" }}>
                          {skill.icon}
                        </span>
                      )}
                      {skill.name}
                    </span>
                  ))}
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
                  falls apart faster than my diet on Friday night. 😄
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
