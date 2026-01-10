"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import { FaInfoCircle, FaChartLine, FaGithub, FaRocket, FaVideo, FaTruck, FaEdit, FaEnvelope, FaRobot, FaShoppingCart, FaEye, FaShoppingBag } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");

  const categories = ["all", "AI/ML", "Full-Stack", "Real-time", "Healthcare"];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" style={{ padding: "6rem 0" }}>
      <div className="container-custom">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <h2 className="section-title">
            <FaRocket style={{ marginRight: "0.75rem", display: "inline" }} />
            Cool Stuff I've Built
            </h2>

            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p className="lead-muted" style={{ maxWidth: "700px", margin: "0 auto" }}>
                Here are some projects that kept me up at night (in a good way!).
                Each one taught me something new, usually after hours of debugging
                and questioning my life choices. 👨‍💻
            </p>
            </div>
        </motion.div>

        {/* Category Filter Buttons */}
        <motion.div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "3rem",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {categories.map((cat, index) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={
                filter === cat ? "btn-primary-custom" : "btn-outline-custom"
              }
              style={{
                fontSize: "0.95rem",
                padding: "0.6rem 1.2rem",
                borderRadius: "2rem"
              }}
            >
              {cat === "all" ? "All Projects" : cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
            className="grid-3-cols"
            layout
        >
            <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project, index) => {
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
                <motion.div
                    key={project.title}
                    className="project-card"
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                >
                    <div
                      className="bounce-animation"
                      style={{ fontSize: "2.5rem", marginBottom: "1.5rem", color: "var(--color-accent)" }}
                    >
                      <ProjectIcon />
                    </div>

                    <h5
                      className="gradient-text"
                      style={{
                        fontSize: "1.4rem",
                        fontWeight: 700,
                        marginBottom: "0.75rem",
                      }}
                    >
                      {project.title}
                    </h5>
                    <p
                      style={{
                        color: "var(--color-text-secondary)",
                        marginBottom: "1.2rem",
                        minHeight: "4rem",
                        fontSize: "0.95rem",
                        lineHeight: 1.6
                      }}
                    >
                      {project.description}
                    </p>

                    {/* Impact Badge */}
                    {project.impact && (
                      <div
                        style={{
                          background: "rgba(var(--color-accent-rgb), 0.1)",
                          border: "1px solid rgba(var(--color-accent-rgb), 0.2)",
                          padding: "0.75rem",
                          borderRadius: "0.75rem",
                          marginBottom: "1.2rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.75rem",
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
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                      {project.tech.map((tag, idx) => (
                        <span key={idx} className="tech-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                </motion.div>
                );
            })}
            </AnimatePresence>
        </motion.div>

        {/* Fun Fact Box */}
        <motion.div
            style={{ marginTop: "4rem" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="card-glass" style={{
            background: "linear-gradient(45deg, rgba(var(--color-primary-rgb), 0.05), rgba(var(--color-accent-rgb), 0.05))",
            padding: "2rem",
            textAlign: "center",
            border: "1px dashed var(--color-border)"
          }}>
            <h6
              style={{
                marginBottom: "1rem",
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                fontSize: "1.2rem"
              }}
            >
              <FaInfoCircle style={{ color: "#3b82f6" }} />
              Behind the Scenes
            </h6>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: 0, maxWidth: "800px", margin: "0 auto" }}>
              These projects represent countless hours of coding, debugging,
              refactoring, and occasionally yelling at my computer. But hey,
              that's what makes development fun, right? Each failure taught me
              something new, and each success made the late nights worth it. 🌙
            </p>
          </div>
        </motion.div>

        {/* View More */}
        <motion.div
            style={{ textAlign: "center", marginTop: "3rem" }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p
            style={{
              color: "var(--color-text-secondary)",
              marginBottom: "1.5rem",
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
            style={{ borderRadius: "2rem", padding: "0.8rem 2rem" }}
          >
            <FaGithub size={20} />
            Explore My GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
