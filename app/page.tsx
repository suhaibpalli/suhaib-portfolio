import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SystemCredentials from "@/components/SystemCredentials";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main id="content" className="relative min-h-screen">
      {/* Global Blueprint Scaffolding */}
      <BackgroundGrid />
      <ScrollProgress />
      
      <Navbar />
      <Hero />
      <About />
      <SystemCredentials />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
