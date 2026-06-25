"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, Globe, GraduationCap, Award, ChevronRight } from "lucide-react";
import { certifications, education, awards, volunteering } from "@/lib/data";

export default function SystemCredentials() {
  const container = useRef<HTMLElement>(null);
  const [ping, setPing] = useState(14);
  const rtcStatus = "Connected";

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    
    // Mock ping fluctuation
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * 8) + 12);
    }, 2000);

    if (prefersReducedMotion) return () => clearInterval(interval);

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set(".bento-cell", { opacity: 0, y: 40 });

      gsap.to(".bento-cell", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
          once: true,
          toggleActions: "play none none none"
        },
      });
    }, container);

    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx.revert();
      clearInterval(interval);
    };
  }, []);

  return (
    <section ref={container} id="credentials" className="py-24 md:py-32 bg-bone border-y border-stone-200 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 border-b border-stone-200 pb-12">
           <div>
             <span className="font-mono text-[10px] uppercase tracking-widest text-swiss-red font-bold mb-4 block">02 — Credentials</span>
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight">System Architecture</h2>
           </div>
           <div className="flex items-center gap-4 text-stone-400 font-mono text-[10px] font-bold">
             <div className="flex items-center gap-2">
               <Globe className="w-3 h-3" />
               <span>LOC: CHENNAI_IN</span>
             </div>
             <div className="w-px h-4 bg-stone-200"></div>
             <span>NODE_01</span>
           </div>
        </div>

        {/* Bento Grid (Architectural 12-column logic) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Terminal Component (Large Cell) */}
          <div className="bento-cell md:col-span-8 bg-stone-900 rounded-sm overflow-hidden shadow-xl">
            <div className="bg-stone-800 px-4 py-2 flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
              </div>
              <span className="font-mono text-[10px] text-stone-400 uppercase tracking-widest">suhaib@terminal ~ /skills</span>
            </div>
            <div 
              className="p-4 md:p-6 font-mono text-sm space-y-4 md:space-y-5 overflow-y-auto h-[260px] md:h-[350px] [&::-webkit-scrollbar]:w-[3px] [&::-webkit-scrollbar-thumb]:bg-stone-600 [&::-webkit-scrollbar-track]:bg-transparent"
              data-lenis-prevent
            >
              {/* Query 1 */}
              <div className="space-y-2">
                <div className="flex gap-3">
                  <span className="text-green-500 font-bold">$</span>
                  <span className="text-stone-300">query stack --category <span className="text-swiss-red">&quot;backend&quot;</span></span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 pl-4 md:pl-5 border-l border-stone-700 ml-2">
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[ENGINE]</span><p className="text-bone text-xs mt-0.5">FastAPI · Django · WebSockets</p></div>
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[DESIGN]</span><p className="text-bone text-xs mt-0.5">Microservices · System Design</p></div>
                </div>
              </div>

              {/* Query 2 */}
              <div className="space-y-2">
                <div className="flex gap-3">
                  <span className="text-green-500 font-bold">$</span>
                  <span className="text-stone-300">query stack --category <span className="text-swiss-red">&quot;ai_ml&quot;</span></span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 pl-4 md:pl-5 border-l border-stone-700 ml-2">
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[FRAMEWORKS]</span><p className="text-bone text-xs mt-0.5">TensorFlow · PyTorch · XGBoost</p></div>
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[LLM / RAG]</span><p className="text-bone text-xs mt-0.5">LangChain · RAG · Hugging Face</p></div>
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[VISION]</span><p className="text-bone text-xs mt-0.5">YOLOv8 · OpenCV · scikit-learn</p></div>
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[OPS]</span><p className="text-bone text-xs mt-0.5">MLOps · A/B Testing · Model Serving</p></div>
                </div>
              </div>

              {/* Query 3 */}
              <div className="space-y-2">
                <div className="flex gap-3">
                  <span className="text-green-500 font-bold">$</span>
                  <span className="text-stone-300">query stack --category <span className="text-swiss-red">&quot;data_infra&quot;</span></span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 pl-4 md:pl-5 border-l border-stone-700 ml-2">
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[STREAMING]</span><p className="text-bone text-xs mt-0.5">Kafka · Apache Beam · Dataflow</p></div>
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[STORAGE]</span><p className="text-bone text-xs mt-0.5">BigQuery · PostgreSQL · Redis · Pinecone</p></div>
                </div>
              </div>

              {/* Query 4 */}
              <div className="space-y-2">
                <div className="flex gap-3">
                  <span className="text-green-500 font-bold">$</span>
                  <span className="text-stone-300">query stack --category <span className="text-swiss-red">&quot;cloud_devops&quot;</span></span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 pl-4 md:pl-5 border-l border-stone-700 ml-2">
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[CLOUD]</span><p className="text-bone text-xs mt-0.5">GCP · Cloud Run · GKE</p></div>
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[CONTAINERS]</span><p className="text-bone text-xs mt-0.5">Docker · Kubernetes · Nginx</p></div>
                  <div><span className="text-stone-500 text-[9px] uppercase font-bold">[CI/CD]</span><p className="text-bone text-xs mt-0.5">GitHub Actions · Cloud Build · Linux</p></div>
                </div>
              </div>

              {/* Blinking cursor */}
              <div className="flex gap-3">
                <span className="text-green-500 font-bold">$</span>
                <span className="w-2 h-4 bg-green-500 animate-pulse inline-block"></span>
              </div>
            </div>
          </div>

          {/* System Health / Proof of Work (Smaller Cell) */}
          <div className="bento-cell md:col-span-4 bg-white border border-stone-200 p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Activity className="w-6 h-6 text-swiss-red" />
                <span className="font-mono text-[10px] font-bold text-stone-400">Live_Status</span>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-stone-50 border border-stone-100 rounded-sm">
                   <span className="block font-mono text-[9px] text-stone-400 uppercase font-bold mb-1">SuhaibLabs Server</span>
                   <div className="flex items-center justify-between font-mono text-xl text-stone-900 font-bold">
                     <span>{ping}ms</span>
                     <span className="text-[10px] text-green-500">Stable</span>
                   </div>
                </div>
                <div className="p-4 bg-stone-50 border border-stone-100 rounded-sm">
                   <span className="block font-mono text-[9px] text-stone-400 uppercase font-bold mb-1">LiveKit RTC Node</span>
                   <div className="flex items-center justify-between font-mono text-xl text-stone-900 font-bold">
                     <span className="text-swiss-red">{rtcStatus}</span>
                      <div className="flex gap-1 h-4 items-end">
                        <div className="w-1 h-2 bg-swiss-red animate-bounce"></div>
                        <div className="w-1 h-4 bg-swiss-red animate-bounce [animation-delay:0.2s]"></div>
                        <div className="w-1 h-3 bg-swiss-red animate-bounce [animation-delay:0.4s]"></div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-stone-400 leading-relaxed font-bold mt-6">
               [Monitoring: MinIO {"//"} Redis {"//"} SMTP]
            </p>
          </div>

          {/* Academic Evidence (Med Cell) */}
          <div className="bento-cell md:col-span-6 bg-white border border-stone-200 p-8">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-6 h-6 text-stone-950" />
              <h3 className="font-serif text-2xl font-bold">Academic Foundation</h3>
            </div>
            <div className="space-y-8">
              <div className="relative pl-6 border-l border-stone-100">
                <div className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-swiss-red"></div>
                <span className="block font-mono text-[10px] uppercase text-stone-400 font-bold mb-1">{education.period}</span>
                <h4 className="font-serif text-lg font-bold">{education.degree}</h4>
                <p className="text-sm text-stone-500 font-light">{education.institution}</p>
              </div>
              <div className="relative pl-6 border-l border-stone-100">
                <div className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-stone-200"></div>
                <span className="block font-mono text-[10px] uppercase text-stone-400 font-bold mb-1">Performance_Metric</span>
                <h4 className="font-serif text-lg font-bold">GPA: {education.gpa}</h4>
                <p className="text-sm text-stone-500 font-light">Academic excellence in Core Computer Science fundamentals.</p>
              </div>
            </div>
          </div>

          {/* Certificates & Specializations (Med Cell) */}
          <div className="bento-cell md:col-span-6 bg-white border border-stone-200 p-8">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-stone-950" />
              <h3 className="font-serif text-2xl font-bold">Verified Specializations</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div key={cert.title} className="group flex items-center justify-between p-4 bg-stone-50 border border-stone-100 transition-colors hover:border-swiss-red/20">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[11px] font-mono font-bold text-stone-900 uppercase leading-tight">
                      {cert.title}
                    </span>
                    <span className="text-[9px] font-mono text-stone-400 uppercase font-bold">{cert.issuer} {"//"} {cert.year}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-swiss-red transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Recognition Cell (7 cols) */}
          <div className="bento-cell md:col-span-7 bg-white border border-stone-200 p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <Award className="w-6 h-6 text-swiss-red" />
              <h3 className="font-serif text-2xl font-bold">Recognition</h3>
            </div>
            <div className="space-y-6">
              {awards.map((award, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-swiss-red shrink-0"></div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-stone-900 leading-tight">{award.title}</h4>
                    <p className="font-mono text-[10px] text-stone-400 uppercase tracking-widest mt-1 font-bold">
                      {award.institution} {"//"} {award.date}
                    </p>
                    <p className="text-sm text-stone-500 font-light mt-1">{award.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering Cell (5 cols) */}
          <div className="bento-cell md:col-span-5 bg-stone-900 border border-stone-800 p-8 flex flex-col justify-between overflow-hidden relative">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-swiss-red/5 blur-3xl -mr-16 -mt-16 rounded-full"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <Globe className="w-6 h-6 text-stone-500" />
                <h3 className="font-serif text-2xl font-bold text-bone">Volunteering</h3>
              </div>
              <div className="space-y-6">
                {volunteering.map((vol, i) => (
                  <div key={i} className="space-y-4">
                    <div>
                      <span className="block font-mono text-[10px] uppercase text-stone-500 font-bold mb-1 tracking-widest">
                        {vol.period}
                      </span>
                      <h4 className="font-serif text-xl font-bold text-bone">{vol.role}</h4>
                      <p className="font-mono text-xs text-swiss-red font-bold mt-1 uppercase tracking-wider">{vol.org}</p>
                    </div>
                    <div className="space-y-2">
                      {vol.highlights.slice(0, 2).map((highlight, j) => (
                        <div key={j} className="flex gap-3 items-start">
                          <span className="text-stone-700 text-xs mt-1">→</span>
                          <p className="text-xs text-stone-400 leading-relaxed font-light">{highlight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-stone-800 relative z-10">
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-stone-600 font-bold">
                Impact: 99%+ Uptime // 500+ Members
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
