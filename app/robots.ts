import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : undefined);\n\nexport default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],\n    ...(siteUrl ? { sitemap: siteUrl.replace(/\\/$/, "") + "/sitemap.xml" } : {}),
  };
}
