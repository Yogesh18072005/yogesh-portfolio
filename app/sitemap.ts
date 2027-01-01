import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : undefined);

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const base = siteUrl.replace(/\/$/, "");
  const routes = [
    "", "/about", "/projects", "/lab", "/contact", "/build",
    "/projects/autotubeai", "/projects/brandpulse", "/projects/viralcut",
  ];
  return routes.map((route) => ({
    url: base + route,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
