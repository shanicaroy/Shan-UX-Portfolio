import { NextResponse } from "next/server";
import { ACCESS_COOKIE, ACCESS_MAX_AGE, accessToken, lockConfigured, passwordMatches } from "@/lib/project-access";

export const dynamic = "force-dynamic";

// A light brake on guessing: 10 wrong tries per address in 10 minutes. It lives
// in memory, so it resets on redeploy; fine for a portfolio.
const WINDOW = 10 * 60 * 1000;
const LIMIT = 10;
const tries = new Map<string, { n: number; since: number }>();

/** POST /api/unlock { password }  Checks the project password on the server and sets the access cookie. */
export async function POST(req: Request) {
  if (!lockConfigured()) return NextResponse.json({ error: "not set up" }, { status: 503 });

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const seen = tries.get(ip);
  const fresh = seen && now - seen.since < WINDOW ? seen : undefined;
  if (fresh && fresh.n >= LIMIT) return NextResponse.json({ error: "too many tries" }, { status: 429 });

  let body: { password?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    /* empty body */
  }

  if (!passwordMatches(body.password)) {
    tries.set(ip, fresh ? { n: fresh.n + 1, since: fresh.since } : { n: 1, since: now });
    await new Promise((r) => setTimeout(r, 400));
    return NextResponse.json({ error: "wrong password" }, { status: 401 });
  }

  tries.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ACCESS_COOKIE, accessToken() as string, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  });
  return res;
}
