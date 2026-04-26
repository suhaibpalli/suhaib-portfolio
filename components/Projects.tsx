"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-bone border-t border-stone-200">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-serif leading-none tracking-tight text-stone-950">
              Selected Works<span className="text-swiss-red">.</span>
            </h2>
          </div>
          <p className="text-stone-500 font-sans uppercase tracking-widest text-sm max-w-xs">
            Production-grade systems engineered for scale and reliability.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-y-16">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start border-t border-stone-300 pt-8"
            >
              {/* Index & Category (2 cols) */}
              <div className="md:col-span-2 flex justify-between md:flex-col gap-4">
                <span className="text-stone-400 font-serif text-xl italic">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <span className="text-xs font-sans uppercase tracking-widest text-stone-950 font-semibold">
                  {project.category}
                </span>
              </div>

              {/* Title & Description (6 cols) */}
              <div className="md:col-span-6 flex flex-col gap-6">
                <h3 className="text-3xl md:text-5xl font-serif text-stone-900 group-hover:text-swiss-red transition-colors duration-500">
                  {project.title}
                </h3>
                <p className="text-stone-600 font-light leading-relaxed text-lg max-w-2xl">
                  {project.description}
                </p>
                <div className="mt-4">
                  <span className="inline-block border border-stone-900 text-stone-900 px-4 py-2 text-xs uppercase tracking-widest">
                    Impact: {project.impact}
                  </span>
                </div>
              </div>

              {/* Tech Stack (4 cols) */}
              <div className="md:col-span-4 flex flex-wrap gap-2 pt-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs uppercase tracking-wider text-stone-500 bg-stone-100 px-3 py-1.5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
