"use client";

interface LogoProps {
  className?: string;
  strokeColor?: string;
}

export default function Logo({ className = "w-full h-full", strokeColor = "#111111" }: LogoProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      {/* Secondary Loop (Dashed Feedback) */}
      <path 
        d="M20 20 H50 C66.5685 20 80 33.4315 80 50 C80 66.5685 66.5685 80 50 80 H20" 
        stroke={strokeColor} 
        strokeWidth="4" 
        strokeDasharray="2 2"
      />
      
      {/* Primary Pipeline (The Throughput Path) */}
      <path 
        d="M80 20 H50 C33.4315 20 20 33.4315 20 50 C20 66.5685 33.4315 80 50 80 H80" 
        stroke={strokeColor} 
        strokeWidth="8"
      />
      
      {/* Processing Node (Swiss Red) */}
      <circle cx="50" cy="50" r="6" fill="#E2231A"/>
    </svg>
  );
}
