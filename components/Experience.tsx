"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/lib/data";

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-24 md:py-32 bg-bone text-charcoal border-t border-stone-200">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        {/* Section Label (3 cols) */}
        <div className="md:col-span-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold sticky top-32">
            04 — History
          </span>
        </div>

        {/* Experience List (9 cols) */}
        <div className="md:col-span-9">
          <div className="flex flex-col border-t border-stone-200">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-b border-stone-200"
              >
                {/* Meta Info (4 cols) */}
                <div className="md:col-span-4 flex flex-col gap-2">
                  <span className="text-stone-400 font-mono uppercase tracking-widest text-[10px] font-bold">
                    {exp.period}
                  </span>
                  <h3 className="text-2xl font-serif text-stone-900 mt-2 font-bold tracking-tight">
                    {exp.company}
                  </h3>
                  <span className="text-swiss-red font-mono text-[10px] font-bold uppercase tracking-widest">
                    {exp.location}
                  </span>
                </div>

                {/* Role & Details (8 cols) */}
                <div className="md:col-span-8 flex flex-col gap-6">
                  <h4 className="text-xl md:text-3xl font-serif text-stone-700 tracking-tight">
                    {exp.role}
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-4 items-start text-stone-500 font-light leading-relaxed text-sm">
                        <span className="mt-2 block w-1 h-1 rounded-full bg-swiss-red shrink-0"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
