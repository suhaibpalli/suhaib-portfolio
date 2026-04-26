"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

const skillCategories = [
  { title: "Languages", data: skills.languages },
  { title: "Web Frameworks", data: skills.webFrameworks },
  { title: "ML Frameworks", data: skills.mlFrameworks },
  { title: "Data Engineering", data: skills.dataEngineering },
  { title: "Cloud & DevOps", data: skills.cloudDevOps },
  { title: "Databases", data: skills.databases },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-bone">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        {/* Section Title (3 cols) */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-sans uppercase tracking-[0.2em] text-stone-400 font-semibold sticky top-32">
            Capabilities // 02
          </h2>
        </div>

        {/* Skills List (9 cols) */}
        <div className="md:col-span-9">
          <div className="flex flex-col border-t border-stone-300">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 py-8 border-b border-stone-300"
              >
                {/* Category Title */}
                <div className="md:col-span-1">
                  <h3 className="text-2xl font-serif text-stone-900">
                    {category.title}
                  </h3>
                </div>
                
                {/* Tech Tags */}
                <div className="md:col-span-2 flex flex-wrap gap-2">
                  {category.data.map((item, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 border border-stone-200 text-stone-600 text-sm font-sans bg-white hover:border-swiss-red hover:text-swiss-red transition-colors cursor-default"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
