"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function About() {
  const container = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        statsRef.current?.children ? Array.from(statsRef.current.children) : [],
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="about" className="py-24 md:py-32 bg-stone-950 text-bone">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start">
        {/* Section Title (3 cols) */}
        <div className="md:col-span-3">
          <h2 className="text-sm font-sans uppercase tracking-[0.2em] text-stone-500 font-semibold sticky top-32">
            Manifesto // 01
          </h2>
        </div>

        {/* Main Content (9 cols) */}
        <div className="md:col-span-9 flex flex-col gap-12">
          <div ref={textRef}>
            <h3 className="text-[clamp(2rem,4vw,3.5rem)] font-serif leading-[1.1] text-bone font-normal mb-8 max-w-4xl">
              I specialize in turning complex algorithmic research into robust, production-ready systems that simply do not fail.
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-stone-400 font-light text-lg leading-relaxed max-w-4xl">
              <p>
                From architecting high-frequency B2B marketplaces to engineering zero-latency telehealth video platforms, my approach is rooted in structural integrity and objective performance.
              </p>
              <p>
                As a Full-Stack AI Engineer, I eliminate the gap between data science and software engineering. I build the entire pipeline: from data ingestion and model training to deployment and the final user interface.
              </p>
            </div>
          </div>

          <div
            ref={statsRef}
            className="border-t border-stone-800 pt-8 mt-8 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <div>
              <span className="block text-4xl font-serif text-swiss-red mb-2">15+</span>
              <span className="text-xs uppercase tracking-widest text-stone-500">Projects Shipped</span>
            </div>
            <div>
              <span className="block text-4xl font-serif text-swiss-red mb-2">1M+</span>
              <span className="text-xs uppercase tracking-widest text-stone-500">Daily Records Processed</span>
            </div>
            <div>
              <span className="block text-4xl font-serif text-swiss-red mb-2">99%</span>
              <span className="text-xs uppercase tracking-widest text-stone-500">System Uptime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
