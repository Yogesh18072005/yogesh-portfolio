import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yogesh Chhikara — Software Developer & AI Engineer",
  description:
    "I build thoughtful software, AI-powered products, and creative tools. Explore AutoTubeAI, BrandPulse, and ViralCut.",
  metadataBase: new URL("https://yogesh18072005.github.io"),
  openGraph: {
    title: "Yogesh Chhikara — Software Developer & AI Engineer",
    description: "Beyond code. Into experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
