import { NextResponse } from "next/server";
import { OWNER_COOKIE, ownerToken, passwordMatches } from "@/lib/comments";

export const dynamic = "force-dynamic";

/** POST /api/owner { password }  Signs the owner in for comment moderation (180 days). */
export async function POST(req: Request) {
  let body: { password?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    /* empty body */
  }
  if (!passwordMatches(body.password)) return NextResponse.json({ error: "wrong password" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(OWNER_COOKIE, ownerToken(), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 180 });
  return res;
}

/** DELETE /api/owner  Signs out. */
export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(OWNER_COOKIE, "", { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
