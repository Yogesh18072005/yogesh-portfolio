import type { Metadata } from "next";
import "./globals.css";
import MotionEnhancer from "@/components/MotionEnhancer";
import RobotCompanion from "@/components/home/RobotCompanion";
import "./robot-roamer.css";

export const metadata: Metadata = {
  title: "Yogesh Chhikara — Full-Stack Developer & AI/ML",
  description: "Computer science student exploring full-stack engineering, practical AI/ML, useful workflows and thoughtful product experiences.",
  applicationName: "Yogesh Chhikara Portfolio",
  category: "technology",
  openGraph: {
    title: "Yogesh Chhikara — Developer & Creative Technologist",
    description: "An interactive digital space for engineering, AI and ideas in motion.",
    type: "website",
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogesh Chhikara — Developer & Creative Technologist",
    description: "Full-stack engineering, AI/ML and interactive digital experiences.",
    images: [{ url: "/opengraph-image" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to main content</a><MotionEnhancer /><RobotCompanion />{children}</body></html>;
}
