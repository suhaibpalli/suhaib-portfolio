"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Send, ChevronRight, Mail, Link } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Contact() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "INITIALIZING_SECURE_CHANNEL...",
    "CONNECTION_ESTABLISHED_VIA_TLS_1.3",
    "TYPE 'help' FOR AVAILABLE COMMANDS",
  ]);
  const container = useRef<HTMLElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.toLowerCase().trim();
    let response = "";

    switch (cmd) {
      case "help":
        response = "AVAILABLE: email, linkedin, github, clear, about";
        break;
      case "email":
        response = "REDIRECTING TO: suhaib@suhaiblabs.com";
        window.location.href = "mailto:suhaib@suhaiblabs.com";
        break;
      case "linkedin":
        response = "OPENING: linkedin.com/in/suhaib";
        window.open("https://linkedin.com/in/suhaib", "_blank");
        break;
      case "github":
        response = "OPENING: github.com/suhaib";
        window.open("https://github.com/suhaib", "_blank");
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "about":
        response = "MUHAMMED SUHAIB // SYSTEM ARCHITECT // CHENNAI_IN";
        break;
      default:
        response = `COMMAND_NOT_FOUND: ${cmd}`;
    }

    setHistory([...history, `> ${input}`, response]);
    setInput("");
  };

  useEffect(() => {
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
           <span className="font-mono text-[9px] uppercase tracking-widest text-stone-500">END_OF_BluePrint</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Text Content (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            <span className="contact-reveal font-mono text-[10px] uppercase tracking-widest text-swiss-red font-bold block">Transmission_End</span>
            <h2 className="contact-reveal text-5xl md:text-7xl font-serif font-bold leading-tight text-bone">Initialize Connection</h2>
            <p className="contact-reveal text-xl text-stone-400 font-light leading-relaxed max-w-md">
              Whether you have a high-throughput system to build or a legacy pipeline to modernize, I am ready to architect.
            </p>
            
            <div className="contact-reveal flex gap-8 pt-8">
               <a href="mailto:suhaib@suhaiblabs.com" className="group flex flex-col gap-2">
                 <Mail className="w-6 h-6 text-stone-500 group-hover:text-swiss-red transition-colors" />
                 <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">Email</span>
               </a>
               <a href="#" className="group flex flex-col gap-2">
                 <Link className="w-6 h-6 text-stone-500 group-hover:text-swiss-red transition-colors" />
                 <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">LinkedIn</span>
               </a>
               <a href="#" className="group flex flex-col gap-2">
                 <TerminalIcon className="w-6 h-6 text-stone-500 group-hover:text-swiss-red transition-colors" />
                 <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">GitHub</span>
               </a>
            </div>
          </div>

          {/* Terminal Interface (7 cols) */}
          <div className="lg:col-span-7">
            <div className="terminal-window bg-stone-900 border border-stone-800 rounded-sm shadow-2xl overflow-hidden aspect-video flex flex-col">
              <div className="bg-stone-800 px-6 py-3 flex items-center justify-between border-b border-stone-700">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <span className="font-mono text-[10px] text-stone-500 uppercase tracking-widest flex items-center gap-2">
                  <TerminalIcon className="w-3 h-3" />
                  Secure_Session_v4.2
                </span>
              </div>
              
              <div className="flex-1 p-8 font-mono text-sm overflow-y-auto scrollbar-hide space-y-3">
                {history.map((line, i) => (
                  <div key={i} className={`${line.startsWith(">") ? "text-swiss-red" : "text-stone-400"}`}>
                    {line}
                  </div>
                ))}
                <form onSubmit={handleCommand} className="flex items-center gap-3">
                  <span className="text-green-500 font-bold">$</span>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 bg-transparent border-none outline-none text-bone caret-swiss-red"
                    autoFocus
                    placeholder="Type a command..."
                  />
                  <button type="submit" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Send className="w-4 h-4 text-stone-500" />
                  </button>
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
