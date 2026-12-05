"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { Comment01Icon, PencilEdit02Icon } from "@hugeicons/core-free-icons";

/**
 * Comments at the end of every case study.
 *
 * A visitor's comment shows for them straight away ("Only you can see this
 * until it's approved") and for everyone else only after Shanica keeps it.
 * Signed in through /owner, she sees every comment with Keep and Delete, and
 * her own comments go live at once with an "Author" tag. The section always
 * shows; until the comment store is connected (see lib/comments.ts) a post is
 * held back with a short note instead of being saved.
 */

type Comment = {
  id: string;
  slug: string;
  name: string;
  text: string;
  createdAt: string;
  status: "approved" | "pending";
  byOwner: boolean;
};

const COLORS = ["#5f6d80", "#76692f", "#3f7564", "#a0566e", "#5c5c66", "#7d6248", "#4f7095"]; // white initials at 5:1 or more
const OWNER_COLOR = "#3d3d44";
const hue = (s: string) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
};
const initials = (s: string) => (s.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || "").join("") || "?").toUpperCase();
const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

export default function CaseComments() {
  const pathname = usePathname();
  const slug = useMemo(() => (pathname || "").split("/").filter(Boolean).pop() || "", [pathname]);
  const mineKey = `cs-my-comments:${slug}`;

  const [enabled, setEnabled] = useState(false);
  const [owner, setOwner] = useState(false);
  const [items, setItems] = useState<Comment[]>([]);
  const [mine, setMine] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [posting, setPosting] = useState(false);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const hpRef = useRef<HTMLInputElement>(null);
  const seen = useRef(new Set<string>());

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/comments?slug=${encodeURIComponent(slug)}`, { cache: "no-store" });
      const data = (await res.json()) as { enabled?: boolean; owner?: boolean; comments?: Comment[] };
      setEnabled(Boolean(data.enabled));
      setOwner(Boolean(data.owner));
      setItems(data.comments || []);
      setNote(res.ok ? "" : "Comments can't be loaded right now.");
    } catch {
      setEnabled(false);
    }
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    try {
      setName(localStorage.getItem("cs-comment-name") || "");
      setMine(JSON.parse(localStorage.getItem(mineKey) || "[]"));
    } catch {
      /* storage unavailable */
    }
    load();
  }, [slug, mineKey, load]);

  const saveMine = (list: Comment[]) => {
    setMine(list);
    try {
      localStorage.setItem(mineKey, JSON.stringify(list.slice(-20)));
    } catch {
      /* ignore */
    }
  };

  // What this visitor sees: kept comments, plus their own waiting ones (the owner sees everything).
  const shown = useMemo(() => {
    const byId = new Map(items.map((c) => [c.id, c]));
    if (!owner) for (const m of mine) if (!byId.has(m.id)) byId.set(m.id, m);
    return [...byId.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }, [items, mine, owner]);
  const approvedCount = items.filter((c) => c.status === "approved").length;
  const waiting = items.filter((c) => c.status !== "approved").length;

  // The section always shows. Until the comment store is connected (lib/comments.ts),
  // posting is held back with a short note and the visitor's text stays in the box.
  const closedMsg = "Comments open soon. This one didn't post, but your text is still here.";

  const fail = (msg: string) => {
    setError(msg);
    setShake((n) => n + 1);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (hpRef.current?.value) return;
    const body = text.trim();
    if (!body) {
      fail("Write a comment first.");
      textRef.current?.focus();
      return;
    }
    if (body.length > 1000) {
      fail("Keep it under 1,000 characters.");
      return;
    }
    if (!enabled) {
      setNote(closedMsg);
      return;
    }
    setPosting(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, name, text: body, website: hpRef.current?.value || "" }),
      });
      const data = (await res.json()) as { comment?: Comment; error?: string };
      if (!res.ok || !data.comment) {
        if (data.error === "comments are off") setNote(closedMsg);
        else fail(res.status === 429 ? "Too many comments for now. Try again in a few minutes." : "That comment didn't post. Try again.");
        return;
      }
      setText("");
      if (textRef.current) textRef.current.style.height = "auto";
      if (data.comment.status === "approved") setItems((list) => [...list, data.comment!]);
      else saveMine([...mine, data.comment]);
    } catch {
      fail("That comment didn't post. Try again.");
    } finally {
      setPosting(false);
    }
  };

  const keep = async (c: Comment) => {
    setItems((list) => list.map((x) => (x.id === c.id ? { ...x, status: "approved" } : x)));
    const res = await fetch(`/api/comments/${c.id}?slug=${encodeURIComponent(slug)}`, { method: "PATCH" }).catch(() => null);
    if (!res || !res.ok) {
      setItems((list) => list.map((x) => (x.id === c.id ? { ...x, status: "pending" } : x)));
      setNote("That didn't save. Try again.");
    }
  };
  const remove = async (c: Comment) => {
    const before = items;
    setConfirming(null);
    setItems((list) => list.filter((x) => x.id !== c.id));
    const res = await fetch(`/api/comments/${c.id}?slug=${encodeURIComponent(slug)}`, { method: "DELETE" }).catch(() => null);
    if (!res || !res.ok) {
      setItems(before);
      setNote("That comment wasn't deleted. Try again.");
    }
  };
  const signOut = async () => {
    await fetch("/api/owner", { method: "DELETE" }).catch(() => null);
    load();
  };

  const displayName = owner ? "Shanica Roy" : name;
  const finishName = (value: string) => {
    const v = value.trim().slice(0, 40);
    setName(v);
    setEditingName(false);
    try {
      localStorage.setItem("cs-comment-name", v);
    } catch {
      /* ignore */
    }
    textRef.current?.focus();
  };

  return (
    <section className="cs-comments" aria-labelledby="cs-comments-title">
      <div className="cs-comments-head">
        <h2 id="cs-comments-title">
          <HugeiconsIcon icon={Comment01Icon} size={17} strokeWidth={1.5} aria-hidden />
          <span>Comments</span>
          <span className="cs-comments-count">{approvedCount}</span>
        </h2>
        <p>Share your thoughts</p>
      </div>

      {owner ? (
        <div className="cs-owner">
          <span className="cs-avatar is-xs" style={{ ["--av" as string]: OWNER_COLOR }} aria-hidden>
            SR
          </span>
          <span>Signed in as Shanica</span>
          <span className={`cs-owner-wait${waiting ? " has-waiting" : ""}`}>{waiting ? `${waiting} waiting for you` : "Nothing waiting"}</span>
          <button type="button" className="cs-c-act is-quiet" onClick={signOut}>
            Sign out
          </button>
        </div>
      ) : null}

      <div
        className="cs-comments-list"
        aria-live="polite"
        onKeyDown={(e: KeyboardEvent) => {
          if (e.key === "Escape" && confirming) setConfirming(null);
        }}
      >
        {shown.length === 0 ? (
          <p className="cs-comments-empty">No comments yet. Be the first to share your thoughts.</p>
        ) : (
          shown.map((c) => {
            const pending = c.status !== "approved";
            const isNew = !seen.current.has(c.id);
            seen.current.add(c.id);
            return (
              <article
                key={c.id}
                className={`cs-comment${pending ? (owner ? " is-pending" : " is-pending is-mine") : ""}${isNew ? " is-new" : ""}`}
              >
                <span className="cs-avatar" style={{ ["--av" as string]: c.byOwner ? OWNER_COLOR : hue(c.name) }} aria-hidden>
                  {initials(c.name)}
                </span>
                <div>
                  <header>
                    <strong style={{ fontWeight: 500 }}>{c.name}</strong>
                    <time dateTime={c.createdAt}>{fmtDate(c.createdAt)}</time>
                    {c.byOwner ? <span className="cs-c-tag is-author">Author</span> : null}
                    {pending ? (
                      <span className="cs-c-tag">{owner ? "Waiting for approval" : "Only you can see this until it's approved"}</span>
                    ) : null}
                  </header>
                  <p>{c.text}</p>
                  {owner ? (
                    <div className="cs-c-actions">
                      {confirming === c.id ? (
                        <>
                          <span className="cs-c-ask">Delete this comment?</span>
                          <button type="button" className="cs-c-act is-danger" onClick={() => remove(c)} autoFocus>
                            Delete
                          </button>
                          <button type="button" className="cs-c-act is-quiet" onClick={() => setConfirming(null)}>
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          {pending ? (
                            <button type="button" className="cs-c-act is-keep" onClick={() => keep(c)}>
                              Keep
                            </button>
                          ) : null}
                          <button type="button" className="cs-c-act is-quiet is-delete" onClick={() => setConfirming(c.id)}>
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })
        )}
      </div>

      <div className="cs-reply">
        <div
          className="cs-reply-author"
          role={owner ? undefined : "button"}
          tabIndex={owner ? -1 : 0}
          aria-label={owner ? undefined : "Your name"}
          onClick={() => !owner && setEditingName(true)}
          onKeyDown={(e) => {
            if (!owner && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              setEditingName(true);
            }
          }}
        >
          <span
            className="cs-avatar is-xs"
            style={{ ["--av" as string]: owner ? OWNER_COLOR : displayName ? hue(displayName) : "#5f6d80" }}
            aria-hidden
          >
            {displayName ? initials(displayName) : "YN"}
          </span>
          {editingName ? (
            <input
              type="text"
              maxLength={40}
              defaultValue={name}
              placeholder="Your name"
              aria-label="Your name"
              autoFocus
              onClick={(e) => e.stopPropagation()}
              onBlur={(e) => finishName(e.currentTarget.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  finishName(e.currentTarget.value);
                }
                if (e.key === "Escape") finishName(name);
              }}
            />
          ) : (
            <strong>{displayName || "Your name"}</strong>
          )}
        </div>
        <form key={shake} className={`cs-reply-form${shake ? " is-invalid" : ""}`} onSubmit={submit} noValidate>
          <HugeiconsIcon icon={PencilEdit02Icon} size={18} strokeWidth={1.5} aria-hidden />
          <label className="cs-sr" htmlFor="cs-c-text">
            Leave a comment
          </label>
          <textarea
            ref={textRef}
            id="cs-c-text"
            rows={1}
            maxLength={1000}
            placeholder="Leave a comment"
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError("");
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 180) + "px";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <input ref={hpRef} className="cs-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden />
          <button type="submit" className="cs-post" disabled={posting}>
            Post
          </button>
        </form>
        {error ? (
          <p className="cs-c-error" role="alert">
            {error}
          </p>
        ) : null}
        {note ? <p className="cs-c-note">{note}</p> : null}
      </div>
    </section>
  );
}
