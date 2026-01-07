"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import { FaInfoCircle, FaChartLine, FaGithub, FaRocket, FaVideo, FaTruck, FaEdit, FaEnvelope, FaRobot, FaShoppingCart, FaEye, FaShoppingBag } from "react-icons/fa";

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", "AI/ML", "Full-Stack", "Real-time", "Healthcare"];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <FaRocket style={{ marginRight: "0.75rem", display: "inline" }} />
          Cool Stuff I've Built
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Here are some projects that kept me up at night (in a good way!).
            Each one taught me something new, usually after hours of debugging
            and questioning my life choices. 👨‍💻
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "2rem",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={
                filter === cat ? "btn-primary-custom" : "btn-outline-custom"
              }
              style={{
                fontSize: "0.9rem",
                padding: "0.5rem 1rem",
              }}
            >
              {cat === "all" ? "All Projects" : cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid-3-cols">
          {filteredProjects.map((project, index) => {
            return (
              <div key={index} className="project-card">
                {(() => {
                  const iconMap: { [key: string]: any } = {
                    video: FaVideo,
                    truck: FaTruck,
                    form: FaEdit,
                    invoice: FaEnvelope,
                    stock: FaChartLine,
                    robot: FaRobot,
                    prediction: FaRobot,
                    cart: FaShoppingCart,
                    eye: FaEye,
                    shopping: FaShoppingBag,
                  };
                  const ProjectIcon = iconMap[project.icon] || FaRocket;
                  return (
                    <div
                      className="bounce-animation"
                      style={{ fontSize: "3rem", marginBottom: "1rem", color: "var(--color-accent)" }}
                    >
                      <ProjectIcon />
                    </div>
                  );
                })()}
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
                    minHeight: "5rem",
                    fontSize: "0.95rem",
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
                    <small
                      style={{
                        color: "var(--color-accent)",
                        fontWeight: 600,
                      }}
                    >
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

        {/* Fun Fact Box */}
        <div style={{ marginTop: "3rem" }}>
          <div className="fun-fact">
            <h6
              style={{
                marginBottom: "0.75rem",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              <FaInfoCircle style={{ color: "#3b82f6" }} />
              Behind the Scenes
            </h6>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: 0 }}>
              These projects represent countless hours of coding, debugging,
              refactoring, and occasionally yelling at my computer. But hey,
              that's what makes development fun, right? Each failure taught me
              something new, and each success made the late nights worth it. 🌙
            </p>
          </div>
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
            These are just the highlights! Check out my GitHub for more
            adventures in code and questionable commit messages.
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
