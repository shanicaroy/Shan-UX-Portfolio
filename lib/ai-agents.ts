/**
 * AI tools and scrapers that may not read the portfolio.
 *
 * When someone pastes a link into Claude, ChatGPT, Perplexity, Gemini and the
 * like, the tool fetches the page with its own reader, which names itself in
 * the User-Agent header. proxy.ts sends every reader on this list to the short
 * profile at /for-ai and refuses them the case studies, images and scripts.
 *
 * Search engines (Googlebot, Bingbot, DuckDuckBot, Applebot) and link previews
 * (LinkedIn, WhatsApp, Slack, X, Facebook) are NOT on the list, so the site
 * still shows up in search and links still preview when shared.
 *
 * This cannot stop AI browsers that run inside a normal browser (ChatGPT's
 * agent, Claude in Chrome, Comet), screenshots, or a reader that hides what it
 * is. It stops the "paste the link into an AI" route.
 */
const AI_AGENTS = new RegExp(
  [
    // OpenAI
    "GPTBot", "ChatGPT", "OAI-SearchBot", "OpenAI",
    // Anthropic (Claude-User is a pasted link; "Claude/" is the Claude app's own browser)
    "ClaudeBot", "Claude-User", "Claude-SearchBot", "Claude-Web", "Claude/", "anthropic",
    // Perplexity
    "PerplexityBot", "Perplexity",
    // Google AI (not Googlebot, which is search)
    "Google-Extended", "Google-CloudVertexBot", "GoogleOther", "Gemini", "NotebookLM",
    // Meta AI (not facebookexternalhit, which is link previews)
    "meta-externalagent", "meta-externalfetcher", "Meta-WebIndexer", "FacebookBot",
    // Other AI companies and AI crawlers
    "Bytespider", "TikTokSpider", "CCBot", "cohere", "Amazonbot", "Applebot-Extended",
    "DuckAssistBot", "MistralAI", "YouBot", "Diffbot", "ImagesiftBot", "Timpibot",
    "omgili", "Webzio", "Ai2Bot", "Kangaroo Bot", "PanguBot", "PetalBot", "Novellum",
    "iaskspider", "Brightbot", "Grok", "xAI", "DeepSeek", "Manus", "Devin",
    // AI scraping services
    "Crawl4AI", "Firecrawl", "Jina", "Apify", "Scrapy", "Tavily", "Exabot",
    // Coding tools and scripts that AI agents fetch pages with
    "Cursor/", "Windsurf", "Codex", "python-requests", "python-urllib", "aiohttp", "httpx",
    "Go-http-client", "node-fetch", "undici", "axios", "okhttp", "curl/", "Wget",
    "libwww", "^node", "^Bun/", "^Deno/",
    // Automated browsers
    "HeadlessChrome", "PhantomJS", "Puppeteer", "Playwright", "Selenium",
    // Web archives (a saved copy could be pasted into an AI instead)
    "archive.org_bot", "ia_archiver", "Wayback", "heritrix",
  ]
    .map((t) => (t.startsWith("^") ? "^" + esc(t.slice(1)) : esc(t)))
    .join("|"),
  "i",
);

function esc(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
}

/** True for AI tools, scrapers and requests with no User-Agent at all (every real browser sends one). */
export function isAiAgent(userAgent: string | null, signatureAgent?: string | null): boolean {
  const ua = (userAgent ?? "").trim();
  if (!ua) return true;
  // ChatGPT's agent signs its requests; the header names the agent's site.
  if (signatureAgent && /chatgpt|openai|anthropic|claude|perplexity/i.test(signatureAgent)) return true;
  return AI_AGENTS.test(ua);
}

/** robots.txt names for AI crawlers (the polite ones also read this file). */
export const AI_ROBOTS = [
  "GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-User", "Claude-SearchBot",
  "Claude-Web", "anthropic-ai", "PerplexityBot", "Perplexity-User", "Google-Extended",
  "Google-CloudVertexBot", "GoogleOther", "Applebot-Extended", "meta-externalagent",
  "meta-externalfetcher", "FacebookBot", "Bytespider", "CCBot", "cohere-ai",
  "cohere-training-data-crawler", "Amazonbot", "DuckAssistBot", "MistralAI-User", "YouBot",
  "Diffbot", "ImagesiftBot", "Timpibot", "omgili", "Webzio-Extended", "AI2Bot", "PanguBot",
  "PetalBot", "Kangaroo Bot", "iaskspider/2.0", "Brightbot 1.0", "FirecrawlAgent",
  "archive.org_bot", "ia_archiver",
];
