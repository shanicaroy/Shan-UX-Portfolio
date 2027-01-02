import { llmsTxt } from "@/content/ai-profile";

export const dynamic = "force-static";

/** /llms.txt: a plain-text map of the portfolio for AI tools (llmstxt.org). */
export function GET() {
  return new Response(llmsTxt(), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
