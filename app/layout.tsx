import type { Metadata } from "next";
import "./globals.css";
import MotionEnhancer from "@/components/MotionEnhancer";
import ImmersiveCanvas from "@/components/ImmersiveCanvas";

export const metadata: Metadata = {
  title: "Yogesh Chhikara — Full-Stack Developer & AI/ML Enthusiast",
  description: "Computer science student building full-stack products, AI-powered workflows and interactive digital experiences.",
  openGraph: {
    title: "Yogesh Chhikara — Developer & Creative Technologist",
    description: "An interactive digital space for engineering, AI and ideas in motion.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yogesh Chhikara — Developer & Creative Technologist",
    description: "Full-stack engineering, AI/ML and interactive digital experiences.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><ImmersiveCanvas /><MotionEnhancer />{children}</body></html>;
}
