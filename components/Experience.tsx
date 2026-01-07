"use client";

import { experience } from "@/lib/data";
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "4rem 0" }}>
      <div className="container-custom">
        <h2 className="section-title">
          <FaBriefcase style={{ marginRight: "0.75rem", display: "inline" }} />
          Work Experience
        </h2>

        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <p className="lead-muted">
            Where I've been making machines smarter and systems faster!
          </p>
        </div>

        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {experience.map((exp, index) => (
            <div
              key={index}
              className="card-dark"
              style={{
                padding: "2rem",
                marginBottom: "2rem",
                position: "relative",
              }}
            >
              {/* Gradient Top Border */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background:
                    "linear-gradient(90deg, var(--color-primary) 0%, var(--color-accent) 100%)",
                }}
              />

              {/* Header */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1rem",
                  flexWrap: "wrap",
                  gap: "1rem",
                }}
              >
                <div>
                  <h4
                    className="accent"
                    style={{ fontSize: "1.5rem", marginBottom: "0.25rem" }}
                  >
                    {exp.company}
                  </h4>
                  <p
                    style={{
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {exp.role}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      marginBottom: "0.25rem",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    <FaMapMarkerAlt className="accent" />
                    {exp.location}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "var(--color-text-muted)",
                    }}
                  >
                    <FaCalendarAlt className="accent" />
                    {exp.period}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  marginBottom: "1rem",
                }}
              >
                {exp.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    style={{
                      color: "var(--color-text-secondary)",
                      marginBottom: "0.5rem",
                      display: "flex",
                      gap: "0.5rem",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      className="accent"
                      style={{ marginTop: "0.25rem", flexShrink: 0 }}
                    >
                      ▸
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {exp.tech.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
