"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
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

