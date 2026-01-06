import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Suhaib Labs | AI/ML Engineer & Full-Stack Developer",
  description:
    "Production ML and MLOps engineer and full-stack developer experienced building end-to-end SaaS features and ML systems.",
  keywords: [
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Machine Learning",
    "Django",
    "FastAPI",
    "React",
    "Next.js",
    "MLOps",
  ],
  authors: [{ name: "Muhammed Suhaib" }],
  openGraph: {
    title: "Suhaib Labs | AI/ML Engineer",
    description: "Building intelligent systems and scalable web applications",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          spaceGrotesk.variable,
          "font-sans bg-bg text-text-primary antialiased"
        )}
      >
        {children}
      </body>
    </html>
  );
}
