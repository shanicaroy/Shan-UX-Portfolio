import { NextResponse, type NextRequest } from "next/server";
import { isAiAgent, isOtherBot, isCaseStudyPath } from "@/lib/ai-agents";

/**
 * Case study content is only ever served to people.
 *
 * AI tools get the short profile at /for-ai for every page, and nothing else.
 * Search engines and other bots may read the home and About pages, but every
 * case study is answered with the same noindex profile, so no search engine keeps
 * a copy that Gemini, AI
 * Overviews, Copilot or ChatGPT search could answer from. Images and videos
 * carry a noindex header instead (next.config.js), so search engines don't keep
 * them either. Link previews
 * (LinkedIn, WhatsApp, Slack, X) and people pass straight through.
 * See lib/ai-agents.ts for who counts as what.
 */
const deny = () =>
  new NextResponse("Not available to AI tools or bots. Visit work.shanicaroy.com in a browser.", {
    status: 403,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex, noarchive" },
  });

const profile = (req: NextRequest) => {
  const res = NextResponse.rewrite(new URL("/for-ai", req.url));
  res.headers.set("x-robots-tag", "noindex, noarchive");
  return res;
};

const isFile = (p: string) => p.startsWith("/_next") || p.startsWith("/api") || /\.[a-z0-9]+$/i.test(p);

export function proxy(req: NextRequest) {
  const ua = req.headers.get("user-agent");
  const { pathname } = req.nextUrl;
  if (pathname === "/robots.txt" || pathname === "/for-ai") return NextResponse.next();

  if (isAiAgent(ua, req.headers.get("signature-agent"))) {
    if (isFile(pathname) || req.headers.get("rsc") || req.nextUrl.searchParams.has("_rsc")) return deny();
    return profile(req);
  }

  if (isOtherBot(ua) && isCaseStudyPath(pathname)) return profile(req);

  return NextResponse.next();
}

/**
 * Pages only. In Next.js 16 the proxy runs as a server function, so it must
 * never sit in front of images, videos, scripts or styles, or of the link
 * prefetches the browser makes in the background: each would wait on the
 * function and pages would load slowly and clicks would hang.
 */
export const config = {
  matcher: [
    {
      source: "/((?!_next/|api/|favicon|icon|apple-icon|.*\\.[a-zA-Z0-9]+$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
