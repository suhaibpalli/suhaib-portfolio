import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import FloatingShapes from "@/components/FloatingShapes";
import MarqueeSection from "@/components/MarqueeSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <FloatingShapes />
      <Navbar />
      <Hero />
      <MarqueeSection />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <footer className="py-6 border-t border-white/10 bg-bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-text-secondary text-sm">
            © 2025 SuhaibLabs - Crafted with ❤️, powered by ☕, and debugged
            with 🐛
          </p>
          <p className="text-text-muted text-xs mt-2">
            &quot;Any sufficiently advanced technology is indistinguishable from
            magic.&quot; - Arthur C. Clarke
          </p>
        </div>
      </footer>
    </main>
  );
}
