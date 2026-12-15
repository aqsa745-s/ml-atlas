import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { TOPICS } from "@/lib/topics";
import { SECTIONS } from "@/lib/sections";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE.url, lastModified: now },
    ...TOPICS.map((t) => ({ url: `${SITE.url}/topics/${t.slug}`, lastModified: now })),
    ...SECTIONS.map((s) => ({ url: `${SITE.url}${s.href}`, lastModified: now })),
  ];
}
