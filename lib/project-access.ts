import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Server-side lock for the password-protected projects (VMware and EY).
 *
 * The password lives only in the PROJECT_PASSWORD environment variable (set in
 * Vercel). It is never in the repo and never sent to the browser. The right
 * password sets an httpOnly cookie holding a signed token, and every request
 * for a locked page is checked against it on the server, twice: in proxy.ts
 * before the page runs, and again inside the page itself.
 *
 * Changing PROJECT_PASSWORD signs everyone out. With it unset, the locked
 * projects stay closed to everyone.
 */

export const LOCKED_SLUGS = ["vmware-cloud-provider-portal", "ey-data-product-factory"] as const;
export type LockedSlug = (typeof LOCKED_SLUGS)[number];

export const ACCESS_COOKIE = "sr_access";
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const secret = () => process.env.PROJECT_PASSWORD || "";

export const lockConfigured = () => secret().length > 0;

const digest = (s: string) => createHash("sha256").update(s).digest();

function same(a: string, b: string) {
  // compare fixed-length digests so the check takes the same time whatever the input
  return timingSafeEqual(digest(a), digest(b));
}

/** The cookie value that proves the password was entered. Null while no password is set. */
export function accessToken(): string | null {
  const s = secret();
  if (!s) return null;
  return createHmac("sha256", s).update("sr-project-access:v1").digest("base64url");
}

export function passwordMatches(input: unknown): boolean {
  const s = secret();
  return typeof input === "string" && s.length > 0 && same(input, s);
}

export function hasAccess(cookieValue: string | undefined): boolean {
  const token = accessToken();
  return Boolean(token && cookieValue && same(cookieValue, token));
}

/** Call at the top of a locked page: sends anyone without access to the password page. */
export async function requireAccess(slug: LockedSlug) {
  const store = await cookies();
  if (!hasAccess(store.get(ACCESS_COOKIE)?.value)) redirect(`/unlock/${slug}`);
}
