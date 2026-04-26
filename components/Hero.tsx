"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Database, Cpu, Layers } from "lucide-react";

export default function Hero() {
  const container = useRef<HTMLElement>(null);
  const headingLeftRef = useRef<HTMLHeadingElement>(null);
  const headingRightRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.to(container.current, { visibility: "visible" })
        .fromTo(
          lineRef.current,
          { scaleX: 0, transformOrigin: "left" },
          { scaleX: 1, duration: 1 }
        )
        .fromTo(
          nameRef.current,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          headingLeftRef.current,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2 },
          "-=0.4"
        )
        .fromTo(
          headingRightRef.current,
          { y: 100, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2 },
          "-=1"
        )
        .fromTo(
          textRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.8"
        )
        .fromTo(
          buttonsRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.8"
        )
        .fromTo(
          statsRef.current?.children ? Array.from(statsRef.current.children) : [],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.2 },
          "-=0.8"
        );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={container}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-12 invisible"
      id="home"
    >
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left / Main Typography (Spans 8 columns) */}
        <div className="md:col-span-8 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-8">
            <div ref={lineRef} className="w-12 h-[2px] bg-swiss-red"></div>
            <span ref={nameRef} className="uppercase tracking-[0.2em] text-sm font-semibold text-stone-500">
              Muhammed Suhaib
            </span>
          </div>

          <h1 className="text-[clamp(3rem,8vw,8rem)] leading-[0.9] font-serif font-medium tracking-tight text-stone-950 mb-8 overflow-hidden">
            <div ref={headingLeftRef}>Engineering</div>
            <span ref={headingRightRef} className="italic font-light text-stone-400 block">Intelligence.</span>
          </h1>

          <p ref={textRef} className="text-lg md:text-xl text-stone-600 max-w-2xl leading-relaxed font-sans font-light">
            Production ML Engineer and Full-Stack Architect. Building scalable
            machine learning systems, real-time data pipelines, and robust APIs.
            Precision in every layer of the stack.
          </p>

          <div ref={buttonsRef} className="mt-12 flex flex-col sm:flex-row gap-6">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 bg-stone-950 text-bone px-8 py-4 font-sans font-medium uppercase tracking-wider text-sm transition-all hover:bg-swiss-red"
            >
              Selected Works
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 font-sans font-medium uppercase tracking-wider text-sm border border-stone-300 text-stone-950 hover:border-stone-950 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Right / Minimal Stats or Structural element (Spans 4 columns) */}
        <div
          ref={statsRef}
          className="md:col-span-4 flex flex-col gap-8 md:pl-12 md:border-l border-stone-200"
        >
          <div className="space-y-2">
            <Cpu className="w-6 h-6 text-swiss-red mb-4" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-stone-900">MLOps</h3>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              End-to-end model training, deployment, and monitoring at scale.
            </p>
          </div>
          
          <div className="space-y-2">
            <Database className="w-6 h-6 text-swiss-red mb-4" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-stone-900">Data Engineering</h3>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              Real-time processing with Kafka, Apache Beam, and GCP.
            </p>
          </div>

          <div className="space-y-2">
            <Layers className="w-6 h-6 text-swiss-red mb-4" strokeWidth={1.5} />
            <h3 className="font-serif text-2xl text-stone-900">Full-Stack</h3>
            <p className="text-sm text-stone-500 font-light leading-relaxed">
              Robust API architecture using FastAPI, Django, and Next.js.
            </p>
          </div>
        </div>
      </div>
      
      {/* Absolute strict grid lines for aesthetics */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 flex justify-center">
        <div className="max-w-[1400px] w-full h-full grid grid-cols-4 md:grid-cols-12 gap-8 px-6 md:px-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-full border-r border-stone-200/50 hidden md:block"></div>
          ))}
        </div>
      </div>
    </header>
  );
}
