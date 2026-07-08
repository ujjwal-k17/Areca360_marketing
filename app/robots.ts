import type { MetadataRoute } from "next";

const BASE = "https://360.arecasteel.com";

// Static export: this emits a plain robots.txt at build time.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
