"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";
import { BsLightningFill, BsChatDots } from "react-icons/bs";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/98 backdrop-blur-xl border-b border-white/10"
          : "bg-bg/95 backdrop-blur-md"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="#home" className="text-2xl font-bold">
            Suhaib<span className="text-accent">Labs</span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            <span className="bg-accent text-bg px-3 py-2 rounded-lg font-semibold text-sm flex items-center gap-2">
              <BsLightningFill />
              Available for cool projects
            </span>
            <a
              href="#contact"
              className="px-4 py-2 border border-white/20 rounded-lg hover:border-accent transition-colors flex items-center gap-2"
            >
              <BsChatDots />
              Let&apos;s Talk
            </a>
            <a
              href="mailto:suhaib.palli@gmail.com?subject=Portfolio%20Inquiry"
              className="px-4 py-2 bg-primary rounded-lg hover:bg-accent transition-colors flex items-center gap-2"
            >
              <FiDownload />
              Request CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-accent text-2xl"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-4 space-y-3 bg-bg-card p-4 rounded-xl"
          >
            <span className="bg-accent text-bg px-3 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 justify-center">
              <BsLightningFill />
              Available for cool projects
            </span>
            <a
              href="#contact"
              className="block w-full px-4 py-2 border border-white/20 rounded-lg hover:border-accent transition-colors text-center"
              onClick={() => setIsOpen(false)}
            >
              Let&apos;s Talk
            </a>
            <a
              href="mailto:suhaib.palli@gmail.com?subject=Portfolio%20Inquiry"
              className="block w-full px-4 py-2 bg-primary rounded-lg hover:bg-accent transition-colors text-center"
              onClick={() => setIsOpen(false)}
            >
              Request CV
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
