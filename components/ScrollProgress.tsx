"use client";

import { useState } from "react";
import { useLenis } from "lenis/react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useLenis((lenis) => {
    setProgress(lenis.progress);
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] bg-swiss-red z-[9999]"
      style={{
        transform: `scaleX(${progress})`,
        transformOrigin: "left",
      }}
      aria-hidden="true"
    />
  );
}
