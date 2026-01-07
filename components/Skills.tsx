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
  FaCogs,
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

  // Top skills for quick view
  const topSkills = [
    { name: "Python", icon: "🐍" },
    { name: "FastAPI", icon: "⚡" },
    { name: "Django", icon: "🎸" },
    { name: "React/Next.js", icon: "⚛️" },
    { name: "TensorFlow", icon: "🧠" },
    { name: "PyTorch", icon: "🔥" },
    { name: "Apache Kafka", icon: "📡" },
    { name: "Apache Beam", icon: "🌊" },
    { name: "Docker", icon: "🐳" },
    { name: "GCP", icon: "☁️" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Redis", icon: "⚡" },
  ];

  return (
    <section style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <span style={{ marginRight: "0.75rem" }}>✨</span>Tech Arsenal
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Here's my collection of digital superpowers (a.k.a. the tools that
            help me turn caffeine into code):
          </p>
        </div>

        {/* Top Skills Pills */}
        <div className="flex-wrap-center" style={{ marginBottom: "2rem" }}>
          {topSkills.map((skill, index) => (
            <div key={index} className="skill-pill">
              <span style={{ fontSize: "1.2rem" }}>{skill.icon}</span>
              {skill.name}
            </div>
          ))}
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
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {category.skills.map((skill, idx) => (
                      <span key={idx} className="tech-tag">
                        {skill}
                      </span>
                    ))}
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
