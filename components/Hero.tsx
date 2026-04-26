"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, Cpu, Terminal, Database, Activity } from "lucide-react";

export default function Hero() {
  const container = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      gsap.set(container.current, { visibility: "visible" });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to(container.current, { visibility: "visible" })
        // Draw structural lines
        .fromTo(
          ".blueprint-line",
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 1.5, stagger: 0.2 }
        )
        // Reveal Name
        .fromTo(
          nameRef.current,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2 },
          "-=1"
        )
        // Reveal Status Badge
        .fromTo(
          statusRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8 },
          "-=0.8"
        )
        // Reveal Title
        .fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.6"
        );
    }, container);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <header
      ref={container}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20 invisible"
      id="home"
    >
      {/* Structural Blueprint Lines (GSAP Animated) */}
      <div ref={linesRef} className="absolute inset-0 pointer-events-none -z-10">
        <div className="max-w-[1400px] mx-auto h-full px-6 md:px-12 grid grid-cols-12 gap-8">
          {Array.from({ length: 13 }).map((_, i) => (
            <div key={i} className="blueprint-line h-full border-r border-stone-200/40 w-px"></div>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          
          {/* Main Info */}
          <div className="lg:col-span-8">
            {/* Agentic Status Badge */}
            <div 
              ref={statusRef}
              className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-stone-200 rounded-full mb-12 shadow-sm"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-600 font-bold">
                Status: Available for Projects
              </span>
            </div>

            {/* Massive Name */}
            <h1 
              ref={nameRef}
              className="text-[clamp(3.5rem,12vw,10.5rem)] leading-[0.82] font-serif font-bold tracking-tighter text-stone-950 mb-12"
            >
              MUHAMMED <br />
              <span className="text-stone-300">SUHAIB</span>
            </h1>

            {/* Disciplines */}
            <div ref={titleRef} className="flex flex-col md:flex-row gap-8 md:gap-16">
              <div className="space-y-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">01 — Intelligence</span>
                <h2 className="text-2xl font-serif text-stone-900 font-bold tracking-tight">System Engineer</h2>
                <p className="text-sm text-stone-500 max-w-xs font-light leading-relaxed">
                  Architecting production ML systems and high-throughput data pipelines.
                </p>
              </div>
              <div className="space-y-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">02 — Architecture</span>
                <h2 className="text-2xl font-serif text-stone-900 font-bold tracking-tight">Full-Stack Architect</h2>
                <p className="text-sm text-stone-500 max-w-xs font-light leading-relaxed">
                  Precision engineering with a focus on real-time systems and scalable APIs.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a
              href="#projects"
              className="group flex items-center justify-between bg-stone-900 text-bone p-8 transition-all hover:bg-swiss-red"
            >
              <div className="space-y-1">
                <span className="block font-mono text-[10px] uppercase tracking-widest opacity-60">View_Index</span>
                <span className="text-xl font-serif font-medium">Selected Works</span>
              </div>
              <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
            </a>

            <div className="p-8 border border-stone-200 bg-white/50 backdrop-blur-sm space-y-4">
              <div className="flex items-center gap-3 text-stone-400">
                <Cpu className="w-4 h-4" />
                <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Core_Infrastructure</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Kafka", "FastAPI", "GCP", "MLOps", "WebRTC"].map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-stone-50 text-stone-600 font-mono text-[10px] border border-stone-100 font-bold">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Corner Blueprint Label */}
      <div className="absolute bottom-12 right-12 hidden md:block">
        <div className="flex items-center gap-4 origin-right rotate-90 translate-y-12">
           <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold">
             Blueprint // Node_01 // © 2026
           </span>
           <div className="w-12 h-px bg-stone-200"></div>
        </div>
      </div>
    </header>
  );
}
