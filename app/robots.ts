import type { MetadataRoute } from "next";
import { AI_ROBOTS } from "@/lib/ai-agents";

/** Search engines may index the site; AI crawlers and web archives may not read it. proxy.ts enforces this for the ones that ignore robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_ROBOTS, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
  };
}
