import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/config";
import { CASE_STUDIES } from "@/content/ai-profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => siteConfig.url + p;
  return [
    { url: u("/"), priority: 1 },
    { url: u("/about"), priority: 0.8 },
    ...CASE_STUDIES.map((p) => ({ url: u(p.href!), priority: 0.9 })),
    { url: u("/llms.txt"), priority: 0.5 },
  ];
}
