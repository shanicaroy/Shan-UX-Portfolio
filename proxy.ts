import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, LOCKED_SLUGS, hasAccess } from "@/lib/project-access";

/**
 * Runs before every page and API request (not static files):
 *
 * 1. Website-copying tools and AI training crawlers that announce themselves
 *    are turned away (robots.txt asks them to stay out; this enforces it).
 * 2. Locked projects (VMware and EY): any request for these pages, by link,
 *    typed URL or prefetch, goes to the password page unless the visitor has
 *    entered the password. The pages also check on their own (lib/project-access.ts).
 */

const BLOCKED_AGENTS =
  /httrack|sitesucker|webcopier|offline explorer|webzip|teleport ?pro|website ?ripper|wget\/|gptbot|claudebot|anthropic-ai|ccbot|bytespider|meta-externalagent|diffbot|omgilibot|imagesiftbot|cohere-ai/i;

export function proxy(request: NextRequest) {
  const agent = request.headers.get("user-agent") || "";
  if (BLOCKED_AGENTS.test(agent)) {
    return new NextResponse("This site can't be copied or crawled by automated tools.", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const [, first, slug] = request.nextUrl.pathname.split("/");
  if (first === "work" && (LOCKED_SLUGS as readonly string[]).includes(slug)) {
    if (!hasAccess(request.cookies.get(ACCESS_COOKIE)?.value)) {
      return NextResponse.redirect(new URL(`/unlock/${slug}`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // pages and API routes only: not built files or anything with a file extension
  // (images, videos, fonts, robots.txt), which keeps it light
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
