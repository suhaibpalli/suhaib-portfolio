"use client";

export default function MarqueeSection() {
  const services = [
    "AI Whisperer",
    "Code Ninja",
    "Data Magician",
    "Bug Hunter",
    "Coffee Consumer",
    "Problem Solver",
  ];

  return (
    <div className="py-8 my-12 overflow-hidden bg-white/[0.02] -rotate-3 opacity-80">
      <div className="flex whitespace-nowrap">
        <div className="animate-marquee flex">
          {[...services, ...services].map((service, i) => (
            <span
              key={i}
              className="text-3xl md:text-5xl font-medium text-gray-400 mx-8 md:mx-16"
            >
              {service}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
