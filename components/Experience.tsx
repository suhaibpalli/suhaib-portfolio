"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin, FiCalendar } from "react-icons/fi";

const experiences = [
  {
    company: "DELQ Solutions",
    role: "AI/ML Engineer (Full-time)",
    location: "Chennai",
    period: "08/2024 – Present",
    highlights: [
      "Full-stack delivery across frontend, backend, AI, DevOps and cloud",
      "Built and containerized microservices (FastAPI/Django) on GCP",
      "Engineered real-time data pipelines using Apache Beam + Kafka",
      "Designed ML features (data ingestion → training → packaged inference)",
      "Architected mwpuae.ae B2B marketplace",
    ],
    tech: [
      "Python",
      "FastAPI",
      "Django",
      "Kafka",
      "Apache Beam",
      "BigQuery",
      "Docker",
      "GCP",
    ],
    color: "from-primary to-accent",
  },
  {
    company: "Amromed Solutions Pvt. Ltd.",
    role: "Python Developer",
    location: "Chennai",
    period: "01/2025 – 12/2025",
    highlights: [
      "Built Telehealth Zoom-clone for virtual therapy sessions",
      "Developed AI Scribe Summarizer reducing doc time by 75%",
      "Created AI-powered Form Builder",
      "Implemented EDI 837P claims parser reducing rejections by 40%",
      "Delivered ML models for revenue/denial prediction (92% accuracy)",
    ],
    tech: [
      "FastAPI",
      "Django",
      "Docker",
      "Kafka",
      "TensorFlow",
      "scikit-learn",
      "GCP",
      "WebRTC",
    ],
    color: "from-blue-500 to-cyan-500",
  },
];

const education = {
  degree: "Bachelor of Engineering (B.E.) — Computer Science",
  institution: "Meenakshi College of Engineering, Chennai",
  gpa: "8.6",
  period: "10/2021 – 05/2025",
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 relative"
        >
          My Journey
          <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-20 h-1 bg-accent rounded-full" />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-text-secondary mb-16 max-w-2xl mx-auto"
        >
          From building ML models to architecting full-stack systems - here&apos;s where
          I&apos;ve been making magic happen! ✨
        </motion.p>

        {/* Work Experience */}
        <div className="max-w-4xl mx-auto space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card p-6 hover-lift relative overflow-hidden"
            >
              {/* Gradient Border */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${exp.color}`}
              />

              {/* Header */}
              <div className="flex flex-wrap items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-accent mb-1">
                    {exp.company}
                  </h3>
                  <p className="text-lg text-text-primary font-semibold">
                    {exp.role}
                  </p>
                </div>
                <div className="text-right text-sm text-text-muted">
                  <div className="flex items-center gap-1 justify-end mb-1">
                    <FiMapPin className="text-accent" />
                    {exp.location}
                  </div>
                  <div className="flex items-center gap-1 justify-end">
                    <FiCalendar className="text-accent" />
                    {exp.period}
                  </div>
                </div>
              </div>

              {/* Highlights */}
              <ul className="space-y-2 mb-4">
                {exp.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-text-secondary text-sm"
                  >
                    <span className="text-accent mt-1">▸</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <FiBriefcase className="text-accent" />
            Education
          </h3>
          <div className="glass-card p-6 hover-lift relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-blue-500" />
            <div className="flex flex-wrap items-start justify-between">
              <div>
                <h4 className="text-xl font-bold text-accent mb-1">
                  {education.degree}
                </h4>
                <p className="text-text-secondary mb-2">{education.institution}</p>
                <p className="text-text-muted text-sm">
                  <span className="text-accent font-semibold">GPA:</span>{" "}
                  {education.gpa}/10
                </p>
              </div>
              <div className="flex items-center gap-1 text-text-muted text-sm">
                <FiCalendar className="text-accent" />
                {education.period}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mt-12"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            🏆 Certifications & Awards
          </h3>
          <div className="glass-card p-6">
            <ul className="grid md:grid-cols-2 gap-3 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                Artificial Intelligence and Machine Learning — IBM
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                Web Development Certificate — AspiraSys
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                MERN Stack — Nerded
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                C++ Programming — Udemy
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent">✓</span>
                Coding Excellence Award (2023)
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
