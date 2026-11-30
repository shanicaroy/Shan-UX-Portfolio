import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";
import { OWNER_COOKIE, addComment, allowPost, commentsEnabled, isOwnerToken, listComments, validSlug } from "@/lib/comments";

export const dynamic = "force-dynamic";

/** GET /api/comments?slug=…  Kept comments for everyone; waiting ones too for the signed-in owner. */
export async function GET(req: Request) {
  if (!commentsEnabled()) return NextResponse.json({ enabled: false });
  const slug = new URL(req.url).searchParams.get("slug");
  if (!validSlug(slug)) return NextResponse.json({ error: "bad slug" }, { status: 400 });
  const owner = isOwnerToken((await cookies()).get(OWNER_COOKIE)?.value);
  try {
    const comments = await listComments(slug, owner);
    return NextResponse.json({ enabled: true, owner, comments }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ enabled: true, owner, comments: [], error: "unavailable" }, { status: 503 });
  }
}

/** POST /api/comments  { slug, name, text, website }  (website is a honeypot) */
export async function POST(req: Request) {
  if (!commentsEnabled()) return NextResponse.json({ error: "comments are off" }, { status: 503 });
  let body: { slug?: unknown; name?: unknown; text?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ ok: true }); // a bot filled the hidden field
  const slug = body.slug;
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const name = (typeof body.name === "string" ? body.name.trim() : "").slice(0, 40) || "Guest";
  if (!validSlug(slug) || !text || text.length > 1000) return NextResponse.json({ error: "bad comment" }, { status: 400 });
  const owner = isOwnerToken((await cookies()).get(OWNER_COOKIE)?.value);
  const ip = ((await headers()).get("x-forwarded-for") || "unknown").split(",")[0].trim();
  try {
    if (!owner && !(await allowPost(ip))) return NextResponse.json({ error: "slow down" }, { status: 429 });
    const comment = await addComment(slug, name, text, owner);
    return NextResponse.json({ comment });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
