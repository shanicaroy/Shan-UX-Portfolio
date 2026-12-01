import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, hasAccess } from "@/lib/project-access";

/**
 * Locked projects (VMware and EY): any request for these pages, by link, typed
 * URL or prefetch, goes to the password page unless the visitor has entered the
 * password. The pages check again on their own (lib/project-access.ts).
 */
export function proxy(request: NextRequest) {
  if (hasAccess(request.cookies.get(ACCESS_COOKIE)?.value)) return NextResponse.next();
  const slug = request.nextUrl.pathname.split("/")[2];
  return NextResponse.redirect(new URL(`/unlock/${slug}`, request.url));
}

export const config = {
  matcher: ["/work/vmware-cloud-provider-portal/:path*", "/work/ey-data-product-factory/:path*"],
};
