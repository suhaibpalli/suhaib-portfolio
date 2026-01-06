"use client";

export default function FloatingShapes() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute top-[20%] left-[10%] w-24 h-24 bg-primary rounded-full opacity-5 animate-float" />
      <div
        className="absolute top-[60%] right-[15%] w-20 h-20 bg-accent rounded-3xl opacity-5 animate-float"
        style={{ animationDelay: "2s", animationDuration: "10s" }}
      />
      <div
        className="absolute top-[80%] left-[50%] w-16 h-16 bg-primary opacity-5 animate-float"
        style={{
          animationDelay: "4s",
          animationDuration: "6s",
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
        }}
      />
    </div>
  );
}
