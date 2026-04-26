"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: ReactNode }) {
  // Sync Lenis with GSAP ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Explicit update on ticker is good
    const update = (time: number) => {
      ScrollTrigger.update();
    };

    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis 
      root 
      options={{ 
        lerp: 0.1, 
        duration: 1.5, 
        smoothWheel: true,
        syncTouch: true 
      }}
    >
      <SyncScrollTrigger />
      {children}
    </ReactLenis>
  );
}

function SyncScrollTrigger() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    
    const update = () => ScrollTrigger.update();
    lenis.on('scroll', update);
    
    return () => {
      lenis.off('scroll', update);
    };
  }, [lenis]);

  return null;
}

