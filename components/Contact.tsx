"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-bone relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center"
        >
          <span className="text-sm font-sans uppercase tracking-[0.2em] text-stone-400 font-semibold mb-8">
            Next Steps // 04
          </span>
          
          <h2 className="text-[clamp(4rem,12vw,14rem)] font-serif leading-[0.8] tracking-tighter text-stone-950 mb-12 hover:text-swiss-red transition-colors duration-500 cursor-pointer">
            <a href={`mailto:${personalInfo.email}`}>LET'S TALK.</a>
          </h2>

          <div className="flex flex-col md:flex-row gap-8 mt-8">
            <a
              href={`mailto:${personalInfo.email}`}
              className="group flex items-center justify-between gap-4 border-b border-stone-300 pb-2 text-stone-900 text-xl font-sans hover:border-stone-900 transition-colors w-full md:w-auto md:min-w-[200px]"
            >
              Email
              <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-stone-900 transition-colors" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-stone-300 pb-2 text-stone-900 text-xl font-sans hover:border-stone-900 transition-colors w-full md:w-auto md:min-w-[200px]"
            >
              LinkedIn
              <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-stone-900 transition-colors" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-stone-300 pb-2 text-stone-900 text-xl font-sans hover:border-stone-900 transition-colors w-full md:w-auto md:min-w-[200px]"
            >
              GitHub
              <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-stone-900 transition-colors" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
