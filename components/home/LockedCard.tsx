"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  Cancel01Icon,
  Copy01Icon,
  Key01Icon,
  Linkedin01Icon,
  Mail01Icon,
  SquareLock02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import { unlockProjects } from "@/lib/unlock";
import HomeCover from "@/components/home/HomeCover";
import { EMAIL, LINKEDIN, type HomeCard } from "@/components/home/home-data";

/**
 * A password-protected project (VMware and EY), option A + B, chosen 1 Dec 2026.
 * Clicking the card lays a frosted panel over its cover: the confidentiality
 * line and two choices, "I have the password" and "I don't have it". The first
 * slides in the password field, the second the ways to reach me (LinkedIn,
 * copy email), each with a way back. The right password opens the case study.
 * Escape or the close button puts the cover back.
 */

type View = "choose" | "enter" | "ask";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export default function LockedCard({ card, className, style, caption }: { card: HomeCard; className: string; style: CSSProperties; caption: ReactNode }) {
  const router = useRouter();
  const uid = useId();
  const [open, setOpen] = useState(false); // the panel is on the page
  const [shown, setShown] = useState(false); // ...and faded in
  const [view, setView] = useState<View>("choose");
  const [value, setValue] = useState("");
  const [wrong, setWrong] = useState(false);
  const [shake, setShake] = useState(0);
  const [opening, setOpening] = useState(false);
  const [checking, setChecking] = useState(false);
  const [problem, setProblem] = useState("");
  const [copied, setCopied] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const show = () => {
    if (open) return;
    setView("choose");
    setValue("");
    setWrong(false);
    setProblem("");
    setOpening(false);
    setOpen(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };
  const hide = () => {
    setShown(false);
    later(() => setOpen(false), 260);
    opener.current?.focus({ preventScroll: true });
  };

  // focus follows the view: the first choice, the field, or LinkedIn
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const root = panel.current?.querySelector<HTMLElement>(`[data-view="${view}"]`);
      root?.querySelector<HTMLElement>("input, a, .lk-choice")?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(t);
  }, [open, view]);

  // The password is checked on the server (/api/unlock); it is not in this code.
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (checking || opening) return;
    setChecking(true);
    const result = await unlockProjects(value);
    setChecking(false);
    if (result === "ok") {
      setWrong(false);
      setProblem("");
      setOpening(true);
      later(() => router.push(card.href ?? "/"), 300);
    } else if (result === "wrong") {
      setProblem("");
      setWrong(true);
      setShake((n) => n + 1);
    } else {
      setWrong(false);
      setProblem(result === "limited" ? "Too many tries. Try again later" : "Couldn't check that. Try again");
    }
  };

  const copy = async () => {
    if (await copyText(EMAIL)) {
      setCopied(true);
      later(() => setCopied(false), 1800);
    }
  };

  const viewProps = (v: View, side: "is-left" | "is-right") => ({
    "data-view": v,
    className: `lk-view ${side}`,
    "aria-hidden": view !== v,
    inert: view !== v,
  });

  return (
    <div className={`${className} is-locked`} style={style}>
      <button
        ref={opener}
        type="button"
        className="h-lock-open"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={show}
      >
        <span className="cs-sr">{card.title}: password protected</span>
      </button>
      <HomeCover card={card}>
        {open ? (
          <div
            ref={panel}
            className={`lk${shown ? " is-on" : ""}`}
            role="dialog"
            aria-label={`${card.title}, password protected`}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.stopPropagation();
                hide();
              }
            }}
          >
            <button type="button" className="lk-x" aria-label="Close" onClick={hide}>
              <HugeiconsIcon icon={Cancel01Icon} size={16} strokeWidth={1.75} aria-hidden />
            </button>
            <div className="lk-views">
              <div {...viewProps("choose", "is-left")}>
                <span className="lk-ic">
                  <HugeiconsIcon icon={SquareLock02Icon} size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="lk-t">Password protected</p>
                <p className="lk-s">This project is under NDA, so only an approved overview is shared.</p>
                <div className="lk-choices">
                  <button type="button" className="lk-choice" onClick={() => setView("enter")}>
                    <span>I have the password</span>
                  </button>
                  <span className="lk-sep" aria-hidden />
                  <button type="button" className="lk-choice is-muted" onClick={() => setView("ask")}>
                    <span>I don&rsquo;t have it</span>
                  </button>
                </div>
              </div>

              <div {...viewProps("enter", "is-right")}>
                <span className="lk-ic">
                  <HugeiconsIcon icon={Key01Icon} size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="lk-t">Enter the password</p>
                <form key={shake} className={`lk-form${wrong ? " is-wrong" : ""}${shake ? " is-shaking" : ""}`} onSubmit={submit} noValidate>
                  <label className="cs-sr" htmlFor={`${uid}-pw`}>
                    Password for {card.title}
                  </label>
                  <input
                    id={`${uid}-pw`}
                    type="password"
                    placeholder="Enter the password"
                    autoComplete="current-password"
                    value={value}
                    autoFocus={shake > 0}
                    onChange={(e) => {
                      setValue(e.target.value);
                      setWrong(false);
                      setProblem("");
                    }}
                  />
                  <button type="submit" className="lk-go" aria-label="Open the case study">
                    <HugeiconsIcon icon={ArrowRight02Icon} size={16} strokeWidth={1.75} aria-hidden />
                  </button>
                </form>
                <p className={`lk-msg${opening ? " is-ok" : ""}`} aria-live="polite">
                  {opening ? "Opening" : wrong ? "Not quite. Try again" : problem}
                </p>
                <button type="button" className="lk-link" onClick={() => setView("choose")}>
                  Back
                </button>
              </div>

              <div {...viewProps("ask", "is-right")}>
                <span className="lk-ic">
                  <HugeiconsIcon icon={Mail01Icon} size={20} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="lk-t">Request the password</p>
                <p className="lk-s">Connect with me and I&rsquo;ll share it with you.</p>
                <div className="lk-actions">
                  <a className="lk-btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    <HugeiconsIcon icon={Linkedin01Icon} size={16} strokeWidth={1.5} aria-hidden />
                    LinkedIn
                    <span className="cs-sr"> (opens in a new tab)</span>
                  </a>
                  <button type="button" className="lk-btn is-quiet" onClick={copy}>
                    <HugeiconsIcon icon={copied ? Tick02Icon : Copy01Icon} size={16} strokeWidth={1.5} aria-hidden />
                    <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
                  </button>
                </div>
                <button type="button" className="lk-link" onClick={() => setView("choose")}>
                  Back
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </HomeCover>
      {caption}
    </div>
  );
}
