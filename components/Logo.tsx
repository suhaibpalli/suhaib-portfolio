"use client";

interface LogoProps {
  className?: string;
  strokeColor?: string;
}

export default function Logo({
  className = "w-full h-full",
  strokeColor = "#111111",
}: LogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Blueprint registration ticks — top-left only (asymmetric = Swiss) */}
      <line x1="4" y1="4" x2="4"  y2="16" stroke={strokeColor} strokeWidth="1.5" />
      <line x1="4" y1="4" x2="16" y2="4"  stroke={strokeColor} strokeWidth="1.5" />

      {/* Input rail */}
      <line
        x1="8" y1="50" x2="35" y2="50"
        stroke={strokeColor}
        strokeWidth="5"
        strokeLinecap="square"
      />

      {/* Processing block — Swiss Red */}
      <rect x="35" y="30" width="30" height="40" fill="#E2231A" />

      {/* Data-layer lines inside the block */}
      <line x1="41" y1="41" x2="59" y2="41" stroke="white" strokeWidth="1.5" strokeLinecap="square" />
      <line x1="41" y1="50" x2="59" y2="50" stroke="white" strokeWidth="1.5" strokeLinecap="square" />
      <line x1="41" y1="59" x2="59" y2="59" stroke="white" strokeWidth="1.5" strokeLinecap="square" />

      {/* Output rail */}
      <line
        x1="65" y1="50" x2="92" y2="50"
        stroke={strokeColor}
        strokeWidth="5"
        strokeLinecap="square"
      />
    </svg>
  );
}
