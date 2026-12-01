"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Linkedin01Icon, UserIcon } from "@hugeicons/core-free-icons";
import HomeLogo from "@/components/home/HomeLogo";
import { COMPANY, type Testimonial } from "@/components/home/home-data";

/**
 * Testimonials, one quote at a time (option A, chosen 1 Dec 2026): a count and
 * two arrows sit beside the heading; below, where we worked together, the quote
 * word for word, then the person and their LinkedIn.
 *
 * The quotes move on by themselves, one after another, and a longer quote stays
 * up longer. A thin purple ring on the Next arrow shows the time left. Hovering
 * the section, or moving keyboard focus into it, freezes it so a quote can be
 * read in full. The arrows always work, and the timer starts again on the quote
 * they land on. Nothing moves on its own with reduced motion, while the section
 * is off screen, or while the tab is in the background.
 */

const words = (s: string) => s.trim().split(/\s+/).length;
/** 7s for a short quote, about 15s for a hundred words, never more than 16s. */
const dwell = (t: Testimonial) => Math.min(16000, Math.max(7000, 2500 + words(t.quote) * 120));
const pad = (n: number) => String(n).padStart(2, "0");

function Avatar({ t, size }: { t: Testimonial; size: number }) {
  if (t.photo) return <img className="tm-av" src={t.photo} alt="" width={size} height={size} loading="lazy" />;
  return (
    <span className="tm-av" aria-hidden>
      <HugeiconsIcon icon={UserIcon} size={size / 2} strokeWidth={1.5} />
    </span>
  );
}

function Where({ t }: { t: Testimonial }) {
  const parts =
    t.theirs === t.mine
      ? [{ k: t.theirs, label: t.relation ?? `Worked together at ${COMPANY[t.mine]}` }]
      : [
          { k: t.theirs, label: `Client at ${COMPANY[t.theirs]}` },
          { k: t.mine, label: `I was at ${COMPANY[t.mine]}` },
        ];
  return (
    <span className="tm-rel">
      {parts.map((p) => (
        <span className="tm-co" key={p.label}>
          <HomeLogo name={p.k} />
          <span>{p.label}</span>
        </span>
      ))}
    </span>
  );
}

export default function HomeTestimonials({ items }: { items: Testimonial[] }) {
  const n = items.length;
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(false); // on once we know motion is welcome
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [manual, setManual] = useState(false); // the visitor has used the arrows at least once
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const fromHeight = useRef<number | null>(null);

  const paused = !auto || hover || focused || !onScreen || hidden;

  useEffect(() => {
    if (n < 2) return;
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = section.current;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    if (el) io.observe(el);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [n]);

  const go = useCallback(
    (i: number, byHand: boolean) => {
      if (stage.current) fromHeight.current = stage.current.offsetHeight;
      if (byHand) setManual(true);
      setCur(((i % n) + n) % n);
    },
    [n]
  );

  // The quote area eases to the new quote's height, so the page below never jumps.
  useLayoutEffect(() => {
    const el = stage.current;
    const from = fromHeight.current;
    fromHeight.current = null;
    if (!el || from === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = el.offsetHeight;
    if (Math.abs(to - from) < 2) return;
    el.style.height = `${from}px`;
    el.classList.add("is-sizing");
    void el.offsetHeight;
    el.style.height = `${to}px`;
    const done = () => {
      el.style.height = "";
      el.classList.remove("is-sizing");
    };
    const t = window.setTimeout(done, 480);
    return () => {
      window.clearTimeout(t);
      done();
    };
  }, [cur]);

  if (!n) return null;

  return (
    <section
      ref={section}
      id="testimonials"
      className={`h-tm${paused ? " is-paused" : ""}`}
      aria-labelledby="h-tm"
      aria-roledescription="carousel"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
      onFocus={(e) => setFocused((e.target as HTMLElement).matches?.(":focus-visible") ?? true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="tm-head">
        <h2 className="cs-h2" id="h-tm">
          Testimonials
        </h2>
        {n > 1 ? (
          <div className="tm-ctl">
            <span className="tm-count" aria-hidden>
              <b>{pad(cur + 1)}</b> / {pad(n)}
            </span>
            <button type="button" className="tm-arrow" aria-label="Previous testimonial" aria-controls="tm-stage" onClick={() => go(cur - 1, true)}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={1.5} aria-hidden />
            </button>
            <button type="button" className="tm-arrow is-next" aria-label="Next testimonial" aria-controls="tm-stage" onClick={() => go(cur + 1, true)}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={1.5} aria-hidden />
              {auto ? (
                // the time left before the next quote; it stops while the section is paused
                <svg className="tm-ring" viewBox="0 0 36 36" aria-hidden>
                  <rect
                    key={cur}
                    x="0.75"
                    y="0.75"
                    width="34.5"
                    height="34.5"
                    rx="7.25"
                    pathLength={1}
                    style={{ animationDuration: `${dwell(items[cur])}ms` }}
                    onAnimationEnd={() => go(cur + 1, false)}
                  />
                </svg>
              ) : null}
            </button>
          </div>
        ) : null}
      </div>

      <div ref={stage} id="tm-stage" className="tm-stage" aria-live={paused || manual ? "polite" : "off"}>
        {items.map((t, i) => (
          <figure
            key={t.name + i}
            className="tm-say"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            aria-hidden={cur !== i}
          >
            <Where t={t} />
            <blockquote className="tm-q">
              {t.quote.split(/\n\s*\n/).map((para, k) => (
                <p key={k}>{para}</p>
              ))}
            </blockquote>
            <figcaption className="tm-say-foot">
              <div className="tm-person">
                <Avatar t={t} size={40} />
                <span className="tm-id">
                  <strong>{t.name}</strong>
                  <span>{t.title}</span>
                </span>
              </div>
              {t.linkedin ? (
                <a
                  className="tm-in"
                  href={t.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.name} on LinkedIn (opens in a new tab)`}
                  tabIndex={cur === i ? 0 : -1}
                >
                  <HugeiconsIcon icon={Linkedin01Icon} size={17} strokeWidth={1.5} aria-hidden />
                </a>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
