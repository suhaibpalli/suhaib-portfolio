"use client";

import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const projects = [
  {
    title: "Telehealth Video Platform (Zoom Clone)",
    description:
      "WebRTC/real-time integration for teleconsults with AI summarizer for session recordings.",
    tech: ["WebRTC", "FastAPI", "LiveKit", "PostgreSQL", "Redis"],
    icon: "🎥",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Real-time Stock Price Tracker",
    description:
      "Converted Flask to FastAPI, integrated Kafka streaming for live price APIs.",
    tech: ["FastAPI", "Kafka", "Docker", "Redis"],
    icon: "📈",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "AI-powered Form Builder",
    description:
      "Drag-and-drop generator using AI to auto-suggest fields and validation rules.",
    tech: ["React", "FastAPI", "OpenAI API", "PostgreSQL"],
    icon: "📝",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "MLOps - Churn/Denial Prediction",
    description:
      "Feature engineering, XGBoost/TensorFlow training, and packaged inference APIs.",
    tech: ["XGBoost", "TensorFlow", "FastAPI", "Docker"],
    icon: "🤖",
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Market Basket Analysis",
    description:
      "Apriori algorithm to surface cross-sell opportunities using Python.",
    tech: ["Python", "Pandas", "NumPy", "scikit-learn"],
    icon: "🛒",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    title: "YOLO CV Demo",
    description:
      "Trained object detection model integrated with live webcam inference.",
    tech: ["YOLO", "PyTorch", "OpenCV", "FastAPI"],
    icon: "👁️",
    gradient: "from-indigo-500 to-purple-500",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-bg-card/30">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4 relative"
        >
          Cool Stuff I&apos;ve Built
          <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-20 h-1 bg-accent rounded-full" />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-text-secondary mb-16 max-w-2xl mx-auto"
        >
          Here are some projects that kept me up at night (in a good way!). Each one
          taught me something new and probably gave me a few more gray hairs. 👨‍💻
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 hover-lift group relative overflow-hidden"
            >
              {/* Gradient Top Border */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}
              />

              {/* Icon */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                {project.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 text-accent">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-text-secondary mb-4 text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-primary/20 border border-primary/30 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-primary/20 border border-primary/40 rounded-lg hover:bg-primary/40 transition-colors text-sm flex items-center gap-2">
                  <FiGithub />
                  Code
                </button>
                <button className="px-4 py-2 bg-accent/20 border border-accent/40 rounded-lg hover:bg-accent/40 transition-colors text-sm flex items-center gap-2">
                  <FiExternalLink />
                  Demo
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fun Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-text-muted italic">
            💡 Pro tip: Most of these started with &quot;How hard could it be?&quot; (Spoiler:
            Very hard, but worth it!)
          </p>
        </motion.div>
      </div>
    </section>
  );
}
