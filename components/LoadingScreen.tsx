"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  if (!isLoading) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "var(--color-bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        animation: "fadeOut 0.5s forwards 1s",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h3 style={{
          color: "#000",
          fontSize: "3rem",
          fontWeight: 800,
          background: "var(--color-accent)",
          padding: "1rem",
          border: "4px solid #000",
          boxShadow: "8px 8px 0px 0px #000",
          textTransform: "uppercase"
        }}>
          Loading<span className="cursor-blink">_</span>
        </h3>
      </div>
      <style jsx>{`
        @keyframes fadeOut {
          to {
            opacity: 0;
            visibility: hidden;
          }
        }
      `}</style>
    </div>
  );
}
