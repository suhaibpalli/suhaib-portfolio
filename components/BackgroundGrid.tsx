"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function BackgroundGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      gsap.set(gridRef.current, { opacity: 1 });
      return;
    }

    // Subtle entrance for the grid lines
    gsap.fromTo(
      gridRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 2, ease: "power2.inOut" }
    );
  }, []);

  return (
    <div
      ref={gridRef}
      className="fixed inset-0 pointer-events-none -z-20 blueprint-bg opacity-0"
      aria-hidden="true"
    />
  );
}
