import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/config";

/** Everyone may read everything: search engines, AI tools and archives. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: siteConfig.url + "/sitemap.xml",
  };
}
