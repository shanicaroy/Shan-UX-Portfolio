import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { OWNER_COOKIE, approveComment, commentsEnabled, deleteComment, isOwnerToken, validSlug } from "@/lib/comments";

export const dynamic = "force-dynamic";

const ID = /^[0-9a-f-]{36}$/;

async function guard(req: Request, id: string) {
  if (!commentsEnabled()) return { error: NextResponse.json({ error: "comments are off" }, { status: 503 }) };
  if (!isOwnerToken((await cookies()).get(OWNER_COOKIE)?.value)) return { error: NextResponse.json({ error: "sign in first" }, { status: 401 }) };
  const slug = new URL(req.url).searchParams.get("slug");
  if (!validSlug(slug) || !ID.test(id)) return { error: NextResponse.json({ error: "bad request" }, { status: 400 }) };
  return { slug };
}

/** PATCH /api/comments/:id?slug=…  Keep a waiting comment (owner only). */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = await guard(req, id);
  if ("error" in g) return g.error;
  try {
    const ok = await approveComment(g.slug as string, id);
    return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "not found" }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

/** DELETE /api/comments/:id?slug=…  Delete a comment (owner only). */
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = await guard(req, id);
  if ("error" in g) return g.error;
  try {
    await deleteComment(g.slug as string, id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
