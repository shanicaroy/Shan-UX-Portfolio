import { NextResponse, type NextRequest } from "next/server";
import { isAiAgent } from "@/lib/ai-agents";

/**
 * AI tools get the short profile at /for-ai, never the portfolio itself.
 * Every page they ask for (home, About, any case study) is answered with the
 * profile; images, videos, scripts and data are refused. People and search
 * engines pass straight through. See lib/ai-agents.ts for who counts.
 */
export function proxy(req: NextRequest) {
  const ua = req.headers.get("user-agent");
  if (!isAiAgent(ua, req.headers.get("signature-agent"))) return NextResponse.next();

  const { pathname } = req.nextUrl;
  if (pathname === "/robots.txt" || pathname === "/for-ai") return NextResponse.next();

  const isFile = pathname.startsWith("/_next") || pathname.startsWith("/api") || /\.[a-z0-9]+$/i.test(pathname);
  if (isFile || req.headers.get("rsc") || req.nextUrl.searchParams.has("_rsc")) {
    return new NextResponse("Not available to AI tools. Visit work.shanicaroy.com in a browser.", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex, noarchive" },
    });
  }

  const res = NextResponse.rewrite(new URL("/for-ai", req.url));
  res.headers.set("x-robots-tag", "noarchive");
  return res;
}

export const config = {
  matcher: "/:path*",
};
