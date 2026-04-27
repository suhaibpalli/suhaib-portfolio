"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About",       href: "#about",       num: "01" },
    { name: "Credentials", href: "#credentials", num: "02" },
    { name: "Projects",    href: "/projects",    num: "03" },
    { name: "History",     href: "#experience",  num: "04" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-bone/90 backdrop-blur-md border-b border-stone-200 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">

        {/* ── Logo ─────────────────────────────────────── */}
        <a
          href="#home"
          className="flex items-center gap-3 group"
          aria-label="Suhaib — back to top"
        >
          <div className="w-10 h-10">
            <Logo />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-sm font-serif font-bold text-stone-900 tracking-tighter uppercase">
              Suhaib
            </span>
            <span className="text-[10px] font-mono text-stone-400 font-bold uppercase tracking-widest">
              Architect
            </span>
          </div>
        </a>

        {/* ── Desktop Nav ───────────────────────────────── */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="group flex flex-col items-start">
              <span className="font-mono text-[9px] text-swiss-red opacity-0 group-hover:opacity-100 transition-opacity">
                {link.num}
              </span>
              <span className="text-xs uppercase tracking-widest font-medium text-stone-500 hover:text-stone-950 transition-colors">
                {link.name}
              </span>
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs uppercase tracking-widest font-bold text-bone bg-stone-900 px-6 py-2 hover:bg-swiss-red transition-colors"
          >
            Contact
          </a>
        </div>

        {/* ── Mobile Toggle ─────────────────────────────── */}
        <button
          className="md:hidden text-stone-950"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open navigation menu"}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile Menu ───────────────────────────────────── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-bone border-b border-stone-200 shadow-xl md:hidden flex flex-col items-center py-8 gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-serif text-stone-900"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 text-sm uppercase tracking-widest font-bold text-bone bg-stone-900 px-8 py-3"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
