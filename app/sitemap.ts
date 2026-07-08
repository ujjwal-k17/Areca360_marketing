import type { MetadataRoute } from "next";

const BASE = "https://360.arecasteel.com";

// Static export: this emits a plain sitemap.xml at build time.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
