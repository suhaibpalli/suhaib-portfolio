"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Mail, Link } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { personalInfo, projects, certifications } from "@/lib/data";

export default function Contact() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "Terminal session established.",
    "Type 'help' to see available commands.",
  ]);
  const container = useRef<HTMLElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const quickCommands = ["help", "email", "hire", "linkedin", "github", "resume"];

  const handleCommandDirect = (cmd: string) => {
    const normalized = cmd.toLowerCase().trim();
    let response = "";

    switch (normalized) {
      case "help":
        response = "AVAILABLE: resume | projects | skills | email | hire | linkedin | github | clear";
        break;
      case "resume":
        response = "REQUEST_RECEIVED: CV delivery requires secure verification. Please contact via email.";
        break;
      case "projects":
        response = `FOUND: ${projects.length} architectural entries. Scrolling to index...`;
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case "skills":
        response = "INFRASTRUCTURE: Kafka, FastAPI, Redis, GCP, K8s, TensorFlow, React.";
        break;
      case "email":
        response = `REDIRECTING: Opening secure channel to ${personalInfo.email}`;
        window.location.href = `mailto:${personalInfo.email}?subject=Project%20Inquiry%20%2F%2F%20Via%20Portfolio&body=Hi%20Suhaib%2C%0A%0A`;
        break;
      case "hire":
        response = "INITIATING: Opening hire channel. Redirecting to email...";
        window.location.href = `mailto:${personalInfo.email}?subject=Hire%20%2F%2F%20${personalInfo.name}&body=Hi%20Suhaib%2C%0A%0AI%27d%20like%20to%20discuss%20a%20role%2Fproject%20with%20you.%0A%0A`;
        break;
      case "linkedin":
        response = "OPENING: LinkedIn Profile // muhammed-suhaib";
        window.open(personalInfo.linkedin, "_blank", "noopener,noreferrer");
        break;
      case "github":
        response = "OPENING: GitHub Repository // suhaibpalli";
        window.open(personalInfo.github, "_blank", "noopener,noreferrer");
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      default:
        response = `COMMAND_NOT_FOUND: ${normalized}. Type 'help' for options.`;
    }

    setHistory(prev => [...prev, `> ${cmd}`, response]);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommandDirect(input);
    setInput("");
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      // Set initial state
      gsap.set(".contact-reveal", { opacity: 0, y: 30 });
      gsap.set(".terminal-window", { opacity: 0, scale: 0.95, y: 40 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container.current,
          start: "top 90%",
          once: true,
          toggleActions: "play none none none"
        }
      });

      tl.to(".contact-reveal", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
      })
      .to(".terminal-window", {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
      }, "-=0.4");
    }, container);

    // Refresh after layout settles
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <section ref={container} id="contact" className="py-24 md:py-32 bg-stone-950 text-bone border-t border-stone-800">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Structural Separator */}
        <div className="flex items-center gap-4 mb-20 opacity-20">
           <div className="w-2 h-2 bg-swiss-red"></div>
           <div className="flex-1 h-px bg-stone-700"></div>
           <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-stone-500 font-bold">05 — Contact</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Text Content (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <span className="contact-reveal font-mono text-[10px] uppercase tracking-[0.3em] text-swiss-red font-bold block">Transmission_Ready</span>
            <h2 className="contact-reveal text-5xl md:text-7xl font-serif font-bold leading-tight text-bone tracking-tighter">Get In Touch</h2>
            <p className="contact-reveal text-xl text-stone-400 font-light leading-relaxed max-w-md">
              Available for architectural consulting, production ML engineering, and complex systems development.
            </p>
            
            <div className="contact-reveal flex gap-8 pt-8">
               <a href={`mailto:${personalInfo.email}`} className="group flex flex-col gap-2" aria-label="Email Muhammed Suhaib">
                 <Mail className="w-6 h-6 text-stone-500 group-hover:text-swiss-red transition-colors" />
                 <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 font-bold">Email</span>
               </a>
               <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-2" aria-label="Muhammed Suhaib's LinkedIn Profile">
                 <Link className="w-6 h-6 text-stone-500 group-hover:text-swiss-red transition-colors" />
                 <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 font-bold">LinkedIn</span>
               </a>
               <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-2" aria-label="Muhammed Suhaib's GitHub Profile">
                 <TerminalIcon className="w-6 h-6 text-stone-500 group-hover:text-swiss-red transition-colors" />
                 <span className="font-mono text-[10px] uppercase tracking-widest opacity-40 font-bold">GitHub</span>
               </a>
            </div>
          </div>

          {/* Terminal Interface (7 cols) */}
          <div className="lg:col-span-7">
            <div className="terminal-window bg-stone-900 border border-stone-800 rounded-sm shadow-2xl overflow-hidden flex flex-col h-[220px] sm:h-[260px] md:aspect-video md:h-auto">
              <div className="bg-stone-800 px-6 py-3 flex items-center justify-between border-b border-stone-700">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-stone-600"></div>
                </div>
                <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest flex items-center gap-2 font-bold">
                  <TerminalIcon className="w-3 h-3" />
                  Terminal_Session
                </span>
              </div>
              
              <div 
                className="flex-1 p-3 md:p-8 font-mono text-sm overflow-y-auto space-y-2 md:space-y-3
                  [&::-webkit-scrollbar]:w-[3px]
                  [&::-webkit-scrollbar-thumb]:bg-stone-600
                  [&::-webkit-scrollbar-track]:bg-transparent"
                data-lenis-prevent
                onClick={() => inputRef.current?.focus()}
              >
                {/* Quick Commands (Pills) */}
                <div className="flex flex-wrap gap-2 pb-3 border-b border-stone-800 mb-4">
                  {quickCommands.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => handleCommandDirect(cmd)}
                      className="px-2 py-1 font-mono text-[9px] uppercase tracking-widest border border-stone-800 text-stone-500 hover:border-swiss-red hover:text-swiss-red transition-colors cursor-pointer"
                    >
                      [{cmd}]
                    </button>
                  ))}
                </div>

                {history.map((line, i) => (
                  <div key={i} className={`${line.startsWith(">") ? "text-swiss-red" : "text-stone-400"}`}>
                    {line}
                  </div>
                ))}
                <form onSubmit={handleCommand} className="flex items-center gap-3">
                  <span className="text-green-500 font-bold">$</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-bone caret-swiss-red font-mono text-base md:text-sm"
                    placeholder="Click here, then type 'help'..."
                  />
                </form>
                <div ref={terminalEndRef} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
