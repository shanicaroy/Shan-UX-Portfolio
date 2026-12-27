import { NextResponse, type NextRequest } from "next/server";
import { isAiAgent, isOtherBot, isCaseStudyPath, isPublicAsset } from "@/lib/ai-agents";

/**
 * Case study content is only ever served to people.
 *
 * AI tools get the short profile at /for-ai for every page, and nothing else.
 * Search engines and other bots may read the home and About pages, but every
 * case study is answered with the same noindex profile, and case study images
 * and videos are refused, so no search engine keeps a copy that Gemini, AI
 * Overviews, Copilot or ChatGPT search could answer from. Link previews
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

  if (isOtherBot(ua)) {
    if (isCaseStudyPath(pathname)) return profile(req);
    if (/\.(webp|png|jpe?g|gif|avif|svg|mp4|webm|mov)$/i.test(pathname) && !pathname.startsWith("/_next") && !isPublicAsset(pathname)) return deny();
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
