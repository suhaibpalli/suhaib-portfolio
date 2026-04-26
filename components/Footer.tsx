"use client";

import { personalInfo } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 border-t border-stone-800 py-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2 items-center md:items-start">
           <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-swiss-red"></div>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-500 font-bold">Muhammed Suhaib</span>
           </div>
           <p className="text-stone-500 font-mono text-[9px] uppercase tracking-widest opacity-60">
             © {currentYear} // Built in Chennai, IN
           </p>
        </div>
        
        <div className="flex gap-8 items-center">
           <button
             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
             className="text-stone-500 font-mono text-[10px] uppercase tracking-widest hover:text-bone transition-colors"
           >
             Back to top
           </button>
           <div className="w-px h-8 bg-stone-800"></div>
           <span className="font-mono text-[10px] text-stone-700 uppercase tracking-widest font-bold">
             v3.1.0
           </span>
        </div>
      </div>
    </footer>
  );
}
