import type { Metadata } from "next";
import { Inter, IBM_Plex_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexSerif = IBM_Plex_Serif({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-serif",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Muhammed Suhaib | AI/ML Engineer & Full-Stack Developer | Production ML Specialist",
  description:
    "Production ML engineer and full-stack developer experienced building end-to-end SaaS platforms, real-time data pipelines, and AI-powered applications. Expertise in Python, FastAPI, Django, TensorFlow, Kafka, Apache Beam, and GCP.",
  keywords: [
    "AI/ML Engineer",
    "Full-Stack Developer",
    "Machine Learning",
    "MLOps",
    "Django",
    "FastAPI",
    "React",
    "Next.js",
    "Python",
    "TensorFlow",
    "PyTorch",
    "Kafka",
    "Apache Beam",
    "GCP",
    "Real-time Systems",
    "Data Pipelines",
    "Chennai Developer",
    "Production ML",
    "SaaS Development",
  ],
  authors: [
    { name: "Muhammed Suhaib", url: "https://suhaibport.netlify.app" },
  ],
  creator: "Muhammed Suhaib",
  openGraph: {
    title: "Muhammed Suhaib | AI/ML Engineer & Full-Stack Developer",
    description:
      "Building intelligent systems, real-time pipelines, and scalable SaaS platforms",
    type: "website",
    locale: "en_US",
    url: "https://suhaibport.netlify.app",
    siteName: "SuhaibLabs",
    images: [{
      url: "https://suhaiblabs.info/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "Muhammed Suhaib — AI/ML Engineer & Full-Stack Developer",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammed Suhaib | AI/ML Engineer",
    description: "Production ML & Full-Stack Developer | Building intelligent systems",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon:
      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='45' fill='%23111111'/><text x='50' y='65' font-family='Arial,sans-serif' font-size='50' font-weight='bold' text-anchor='middle' fill='%23F5F5F0'>S</text></svg>",
  },
};

import { SmoothScroll } from "@/components/SmoothScroll";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexSerif.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-bone text-charcoal selection:bg-charcoal selection:text-bone" suppressHydrationWarning>
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-swiss-red text-bone px-4 py-2 font-mono text-xs uppercase tracking-widest">
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
