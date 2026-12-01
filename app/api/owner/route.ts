import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { OWNER_COOKIE, isOwnerToken, ownerToken, passwordMatches } from "@/lib/comments";

export const dynamic = "force-dynamic";

/** GET /api/owner  Whether this browser is signed in as the owner (the copy protection stays off for the owner). */
export async function GET() {
  const store = await cookies();
  const owner = isOwnerToken(store.get(OWNER_COOKIE)?.value);
  return NextResponse.json({ owner }, { headers: { "Cache-Control": "private, no-store" } });
}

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
