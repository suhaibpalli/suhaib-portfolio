"use client";

import { motion } from "framer-motion";
import { experience, education } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 bg-stone-950 text-bone border-t border-stone-800">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        {/* Section Title (3 cols) */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-sans uppercase tracking-[0.2em] text-stone-500 font-semibold sticky top-32">
            Experience // 03
          </h2>
        </div>

        {/* Experience List (9 cols) */}
        <div className="md:col-span-9">
          <div className="flex flex-col border-t border-stone-800">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-b border-stone-800"
              >
                {/* Meta Info (4 cols) */}
                <div className="md:col-span-4 flex flex-col gap-2">
                  <span className="text-stone-500 font-sans uppercase tracking-widest text-xs">
                    {exp.period}
                  </span>
                  <h3 className="text-2xl font-serif text-bone mt-2">
                    {exp.company}
                  </h3>
                  <span className="text-swiss-red font-sans text-sm">
                    {exp.location}
                  </span>
                </div>

                {/* Role & Details (8 cols) */}
                <div className="md:col-span-8 flex flex-col gap-6">
                  <h4 className="text-xl md:text-3xl font-serif text-stone-300">
                    {exp.role}
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-4 items-start text-stone-400 font-light leading-relaxed">
                        <span className="text-swiss-red mt-1.5 opacity-50 block w-1 h-1 rounded-full bg-swiss-red shrink-0"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}

            {/* Education Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-b border-stone-800"
            >
              <div className="md:col-span-4 flex flex-col gap-2">
                <span className="text-stone-500 font-sans uppercase tracking-widest text-xs">
                  {education.period}
                </span>
                <h3 className="text-2xl font-serif text-bone mt-2">
                  Education
                </h3>
              </div>
              <div className="md:col-span-8 flex flex-col gap-4">
                <h4 className="text-xl md:text-3xl font-serif text-stone-300">
                  {education.degree}
                </h4>
                <p className="text-stone-400 font-light text-lg">
                  {education.institution}
                </p>
                <div className="mt-2">
                  <span className="inline-block border border-stone-700 text-stone-400 px-4 py-2 text-xs uppercase tracking-widest">
                    GPA: {education.gpa}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
