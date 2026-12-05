import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

/**
 * Case-study comments, stored in Upstash Redis (connected through Vercel).
 *
 * A visitor's comment is saved as waiting; only the owner can keep it (it then
 * shows for everyone) or delete it. The owner's own comments go live at once.
 * Everything here is inert until the environment variables are set; until then
 * the comment section still shows, but a post is held back with a short note:
 *
 *   KV_REST_API_URL / KV_REST_API_TOKEN   (set by Vercel's Upstash integration;
 *     UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN also work)
 *   COMMENTS_OWNER_PASSWORD                the password for /owner
 */

export type Comment = {
  id: string;
  slug: string;
  name: string;
  text: string;
  createdAt: string;
  status: "approved" | "pending";
  byOwner: boolean;
};

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
const OWNER_PASSWORD = process.env.COMMENTS_OWNER_PASSWORD || "";

export const OWNER_COOKIE = "cs_owner";
export const commentsEnabled = () => Boolean(URL_ && TOKEN);

const SLUG = /^[a-z0-9-]{1,80}$/;
export const validSlug = (s: unknown): s is string => typeof s === "string" && SLUG.test(s);

type Cmd = (string | number)[];
async function redis(commands: Cmd[]): Promise<unknown[]> {
  const res = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`comment store ${res.status}`);
  const out = (await res.json()) as { result?: unknown; error?: string }[];
  return out.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

const kApproved = (slug: string) => `cmts:${slug}:approved`;
const kPending = (slug: string) => `cmts:${slug}:pending`;
const kItem = (id: string) => `cmt:${id}`;

async function load(ids: string[]): Promise<Comment[]> {
  if (!ids.length) return [];
  const [values] = await redis([["MGET", ...ids.map(kItem)]]);
  return (values as (string | null)[])
    .map((v) => {
      try {
        return v ? (JSON.parse(v) as Comment) : null;
      } catch {
        return null;
      }
    })
    .filter((c): c is Comment => Boolean(c));
}

export async function listComments(slug: string, includePending: boolean) {
  const cmds: Cmd[] = [["ZRANGE", kApproved(slug), 0, 499]];
  if (includePending) cmds.push(["ZRANGE", kPending(slug), 0, 499]);
  const [approved, pending] = (await redis(cmds)) as string[][];
  const items = await load([...(approved || []), ...(pending || [])]);
  return items.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function addComment(slug: string, name: string, text: string, byOwner: boolean) {
  const c: Comment = {
    id: randomUUID(),
    slug,
    name: byOwner ? "Shanica Roy" : name,
    text,
    createdAt: new Date().toISOString(),
    status: byOwner ? "approved" : "pending",
    byOwner,
  };
  await redis([
    ["SET", kItem(c.id), JSON.stringify(c)],
    ["ZADD", byOwner ? kApproved(slug) : kPending(slug), Date.now(), c.id],
  ]);
  return c;
}

export async function approveComment(slug: string, id: string) {
  const [item] = await load([id]);
  if (!item || item.slug !== slug) return false;
  item.status = "approved";
  await redis([
    ["SET", kItem(id), JSON.stringify(item)],
    ["ZREM", kPending(slug), id],
    ["ZADD", kApproved(slug), Date.parse(item.createdAt) || Date.now(), id],
  ]);
  return true;
}

export async function deleteComment(slug: string, id: string) {
  await redis([["ZREM", kPending(slug), id], ["ZREM", kApproved(slug), id], ["DEL", kItem(id)]]);
  return true;
}

/** At most 5 comments per visitor every 10 minutes. */
export async function allowPost(ip: string) {
  const key = `cmts:rate:${ip}`;
  const [count] = await redis([["INCR", key], ["EXPIRE", key, 600, "NX"]]);
  return Number(count) <= 5;
}

// --- owner sign-in: a signed cookie, checked on every moderation request ---
const sign = () => createHmac("sha256", OWNER_PASSWORD).update("cs-owner-v1").digest("hex");
export const ownerToken = () => (OWNER_PASSWORD ? sign() : "");
export function isOwnerToken(value: string | undefined) {
  if (!OWNER_PASSWORD || !value) return false;
  const a = Buffer.from(value);
  const b = Buffer.from(sign());
  return a.length === b.length && timingSafeEqual(a, b);
}
export function passwordMatches(input: unknown) {
  if (!OWNER_PASSWORD || typeof input !== "string") return false;
  const a = createHmac("sha256", "cmp").update(input).digest();
  const b = createHmac("sha256", "cmp").update(OWNER_PASSWORD).digest();
  return timingSafeEqual(a, b);
}
