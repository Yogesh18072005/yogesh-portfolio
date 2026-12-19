import type { Metadata } from "next";
import "./globals.css";
import MotionEnhancer from "@/components/MotionEnhancer";

export const metadata: Metadata = {
  title: { default: "Yogesh Chhikara — Full-Stack Developer & AI/ML", template: "%s | Yogesh Chhikara" },
  description: "Computer science student exploring full-stack engineering, practical AI/ML, useful workflows and thoughtful product experiences.",\n  applicationName: "Yogesh Chhikara Portfolio",\n  category: "technology",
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
    images: ["/twitter-image"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MotionEnhancer />{children}</body></html>;
}
