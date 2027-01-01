import type { MetadataRoute } from "next";
import { SITE_URL, writing } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://austinjian.ca",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...writing.map((post) => ({
      url: `${SITE_URL}${post.href}`,
      lastModified: new Date(post.date),
    })),
  ];
}
