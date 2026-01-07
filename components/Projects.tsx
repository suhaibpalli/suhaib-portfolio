"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaInfoCircle,
  FaChartLine,
} from "react-icons/fa";

// Optional: You can map emoji to icon components for more customization
const iconMap: Record<string, string> = {
  "🎥": "FaVideo",
  "🚚": "FaTruck",
  "📝": "FaEdit",
  "📈": "FaChartLine",
  "🤖": "FaRobot",
  "🛒": "FaShoppingCart",
  "👁️": "FaEye",
  "🛍️": "FaStore",
};

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");

  // Optional: Define categories to filter projects if expanding later
  const categories = [
    "all",
    "AI/ML",
    "Full-Stack",
    "Real-time",
    "Healthcare",
  ];

  return (
    <section id="projects" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <span style={{ marginRight: "0.75rem" }}>🚀</span>Cool Stuff I've Built
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Here are some projects that kept me up at night (in a good way!).{" "}
            <span style={{ fontSize: "1.25rem" }}>👨‍💻</span>
          </p>
        </div>

        {/* Filter Buttons (Optional Enhancement) */}
        {/* You can add category filtering here */}

        {/* Projects Grid */}
        <div className="grid-3-cols">
          {projects.map((project, index) => {
            return (
              <div key={index} className="project-card">
                <div
                  className="project-icon bounce-animation"
                  style={{ fontSize: "3rem" }}
                >
                  {project.icon}
                </div>
                <h5
                  className="accent"
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                  }}
                >
                  {project.title}
                </h5>
                <p
                  style={{
                    color: "var(--color-text-secondary)",
                    marginBottom: "0.75rem",
                    minHeight: "4rem",
                  }}
                >
                  {project.description}
                </p>

                {/* Impact Badge */}
                {project.impact && (
                  <div
                    style={{
                      background: "rgba(254, 167, 6, 0.15)",
                      border: "1px solid rgba(254, 167, 6, 0.3)",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "0.5rem",
                      marginBottom: "1rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <FaChartLine style={{ color: "var(--color-accent)" }} />
                    <small style={{ color: "var(--color-accent)" }}>
                      {project.impact}
                    </small>
                  </div>
                )}

                {/* Tech Tags */}
                <div style={{ marginBottom: "1rem" }}>
                  {project.tech.map((tag, idx) => (
                    <span key={idx} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* View More */}
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <p
            style={{
              color: "var(--color-text-secondary)",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
            }}
          >
            <FaInfoCircle />
            These are just the highlights! Check out my GitHub for more adventures in code.
          </p>
          <a
            href="https://github.com/suhaibpalli"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-custom"
          >
            <FaGithub />
            Explore My GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
