"use client";

import { projects } from "@/lib/data";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ExternalLink, ArrowRight, Code } from "lucide-react";

interface ProjectsProps {
  featured?: boolean;
}

export default function Projects({ featured = false }: ProjectsProps) {
  const container = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Set initial state manually before creating the trigger 
      gsap.set(".project-item", { opacity: 0, y: 60 });

      // 2. Create the animation
      gsap.to(".project-item", {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    }, container);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      ctx.revert();
      clearTimeout(refreshTimer);
    };
  }, []);

  return (
    <section ref={container} id="projects" className="py-24 md:py-32 bg-bone relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-20 border-b border-stone-200 pb-12 flex justify-between items-end">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold mb-4 block">03 — Selected Works</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight">Applied Logic</h2>
          </div>
          <span className="font-mono text-[10px] text-stone-400 font-bold uppercase hidden md:block">
            Project_Index // 01—0{projects.length}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1">
          {(featured ? projects.slice(0, 3) : projects).map((project, index) => (
            <div
              key={index}
              className="project-item group relative grid grid-cols-1 md:grid-cols-12 gap-8 py-12 border-b border-stone-100 items-start transition-all hover:bg-stone-50/50"
            >
              {/* Project Info (10 cols) */}
              <div className="md:col-span-10 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-stone-300">0{index + 1}</span>
                  <h3 className="text-3xl md:text-4xl font-serif font-medium text-stone-900 group-hover:text-swiss-red transition-colors">
                    {project.title}
                  </h3>
                </div>

                <div className="relative min-h-[80px]">
                  {/* Standard Description */}
                  <p className="text-lg text-stone-600 font-light leading-relaxed max-w-2xl transition-all duration-500 group-hover:opacity-0 group-hover:translate-y-[-10px]">
                    {project.description}
                  </p>

                  {/* Technical Specs Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-10 group-hover:translate-y-0 flex flex-col justify-center pointer-events-none">
                    <div className="flex flex-wrap gap-8">
                      <div className="space-y-1">
                        <span className="block font-mono text-[10px] uppercase text-swiss-red font-bold">Impact</span>
                        <span className="block font-mono text-sm text-stone-900">{project.impact}</span>
                      </div>
                      <div className="space-y-1">
                        <span className="block font-mono text-[10px] uppercase text-swiss-red font-bold">Category</span>
                        <span className="block font-mono text-sm text-stone-900">{project.category}</span>
                      </div>
                      <div className="space-y-1">
                        <span className="block font-mono text-[10px] uppercase text-swiss-red font-bold">Status</span>
                        <span className="block font-mono text-sm text-stone-900">Production_Ready</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-white border border-stone-200 text-stone-400 font-mono text-[9px] uppercase tracking-wider font-bold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links (2 cols) */}
              <div className="md:col-span-2 flex md:justify-end gap-6 pt-4 md:pt-0">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-stone-400 hover:text-swiss-red transition-colors"
                  >
                    <Code className="w-3 h-3" />
                    Source
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 group/link"
                    aria-label={`View live deployment for ${project.title}`}
                  >
                    <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center group-hover/link:bg-swiss-red group-hover/link:text-bone transition-all">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-widest text-stone-400 group-hover/link:text-stone-900">Deploy</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        {/* View All CTA — only shown on homepage */}
        {featured && (
          <div className="mt-12 pt-12 border-t border-stone-200 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400 font-bold">
              Showing 3 of {projects.length} projects
            </span>
            <a
              href="/projects"
              className="group flex items-center gap-3 font-mono text-xs uppercase tracking-widest font-bold text-stone-900 hover:text-swiss-red transition-colors"
            >
              View Full Index
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
