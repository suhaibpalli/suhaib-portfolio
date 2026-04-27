import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import BackgroundGrid from "@/components/BackgroundGrid";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Projects — Muhammed Suhaib",
  description:
    "A complete index of production systems built by Muhammed Suhaib — AI/ML pipelines, SaaS platforms, healthcare OS, and real-time architectures.",
  openGraph: {
    title: "Projects — Muhammed Suhaib",
    description:
      "Production AI/ML systems, SaaS platforms, and real-time architectures.",
    url: "https://suhaiblabs.info/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen">
      <BackgroundGrid />
      <ScrollProgress />
      <Navbar />

      {/* Page Header */}
      <section className="pt-40 pb-0 border-b border-stone-200">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end pb-12">
            <div className="md:col-span-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-stone-400 font-bold block mb-6">
                03 — Project Index
              </span>
              <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-serif font-bold tracking-tighter text-stone-950 leading-[0.9]">
                Applied Logic
              </h1>
            </div>
            <div className="md:col-span-4 md:text-right">
              <span className="font-mono text-[10px] text-stone-400 font-bold uppercase tracking-widest">
                Full Index // All Systems
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Full Projects List — no featured prop = shows all 7 */}
      <Projects />

      <Footer />
    </main>
  );
}
