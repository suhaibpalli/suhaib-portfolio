"use client";

import { personalInfo } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 border-t border-stone-800 py-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-stone-500 font-sans text-xs uppercase tracking-widest">
          © {currentYear} {personalInfo.name}. All rights reserved.
        </p>
        
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-stone-500 font-sans text-xs uppercase tracking-widest hover:text-bone transition-colors"
        >
          Back to Top ↑
        </button>
      </div>
    </footer>
  );
}
