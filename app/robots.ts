import type { MetadataRoute } from "next";

/**
 * robots.txt. Search engines can still list the site (recruiters find it that
 * way), but AI training crawlers and website-copying tools are told to stay out.
 * proxy.ts also turns the best-known ones away, since robots.txt is only a request.
 *
 * AI search assistants that fetch a page when someone asks about it (ChatGPT
 * search, Perplexity) are left alone, so the site can still come up there.
 */

const AI_TRAINING_BOTS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "meta-externalagent",
  "Diffbot",
  "Omgilibot",
  "ImagesiftBot",
  "cohere-ai",
];

const SITE_COPIERS = ["HTTrack", "SiteSucker", "WebCopier", "Offline Explorer", "WebZIP", "Teleport", "Wget"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/owner", "/unlock/"] },
      { userAgent: [...AI_TRAINING_BOTS, ...SITE_COPIERS], disallow: "/" },
    ],
    host: "https://work.shanicaroy.com",
  };
}
