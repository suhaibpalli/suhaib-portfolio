import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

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
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' style='stop-color:%23913CFF'/><stop offset='100%25' style='stop-color:%23FEA706'/></linearGradient></defs><circle cx='50' cy='50' r='45' fill='url(%23grad)'/><text x='50' y='60' font-family='Arial,sans-serif' font-size='40' font-weight='bold' text-anchor='middle' fill='white'>S</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }}>
      <body
        className={spaceGrotesk.className}
        style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
