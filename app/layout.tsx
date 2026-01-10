import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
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
      "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><defs><linearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' style='stop-color:%23913CFF'/><stop offset='100%25' style='stop-color:%23FEA706'/></linearGradient></defs><circle cx='50' cy='50' r='45' fill='url(%23grad)'/><text x='50' y='65' font-family='Arial,sans-serif' font-size='50' font-weight='bold' text-anchor='middle' fill='white'>S</text></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }} suppressHydrationWarning>
      <body
        className={spaceGrotesk.className}
        style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
