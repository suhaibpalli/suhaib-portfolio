"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { BsRobot, BsCode, BsHeart } from "react-icons/bs";

export default function About() {
  const [showMLDetails, setShowMLDetails] = useState(false);
  const [showFSDetails, setShowFSDetails] = useState(false);

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 relative"
        >
          Who Am I?
          <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-20 h-1 bg-accent rounded-full" />
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* AI/ML Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 hover-lift"
          >
            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <BsRobot className="text-accent" />
              AI/ML Engineer 🧠
            </h3>
            <p className="text-sm text-text-muted mb-4">(The fun stuff!)</p>
            <p className="text-text-secondary mb-4">
              I design, prototype, and deploy ML models that actually work in production
              (shocking, I know!). My specialty is turning research papers into real
              systems that don&apos;t crash at 3 AM.
            </p>
            <button
              onClick={() => setShowMLDetails(!showMLDetails)}
              className="text-accent flex items-center gap-2 hover:underline"
            >
              The Technical Details <FiChevronDown className={showMLDetails ? "rotate-180" : ""} />
            </button>
            {showMLDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 space-y-3"
              >
                <h4 className="font-semibold text-accent">What I Actually Do:</h4>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      <strong>Modeling:</strong> XGBoost, TensorFlow, PyTorch (and
                      occasionally arguing with them)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      <strong>MLOps:</strong> Docker containers, CI/CD pipelines, model
                      versioning
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      <strong>Real-time Magic:</strong> Kafka streams, Apache Beam
                    </span>
                  </li>
                </ul>
              </motion.div>
            )}
          </motion.div>

          {/* Full-Stack Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 hover-lift"
          >
            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
              <BsCode className="text-accent" />
              Full-Stack Developer 💻
            </h3>
            <p className="text-sm text-text-muted mb-4">(The practical stuff!)</p>
            <p className="text-text-secondary mb-4">
              I build web apps that don&apos;t just look pretty but actually do useful
              things. From APIs that respond faster than my reflexes to UIs that even my
              grandmother could use!
            </p>
            <button
              onClick={() => setShowFSDetails(!showFSDetails)}
              className="text-accent flex items-center gap-2 hover:underline"
            >
              The Technical Details <FiChevronDown className={showFSDetails ? "rotate-180" : ""} />
            </button>
            {showFSDetails && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="mt-4 space-y-3"
              >
                <h4 className="font-semibold text-accent">My Arsenal:</h4>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      <strong>Backend:</strong> Django, FastAPI, PostgreSQL
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      <strong>Frontend:</strong> React, Next.js, Tailwind CSS
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>
                      <strong>DevOps:</strong> Docker, GCP, CI/CD
                    </span>
                  </li>
                </ul>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Personal Touch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 glass-card p-6 border-accent/30 text-center"
        >
          <h3 className="font-bold mb-3 flex items-center justify-center gap-2 text-accent">
            <BsHeart />
            When I&apos;m Not Coding...
          </h3>
          <p className="text-text-secondary">
            You&apos;ll find me exploring the latest AI research papers (nerd alert! 🤓),
            contributing to open-source projects, mentoring fellow developers, or trying to
            explain to my family why &quot;turning it off and on again&quot; really does solve
            90% of tech problems.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
