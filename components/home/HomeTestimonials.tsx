"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Linkedin01Icon, UserIcon } from "@hugeicons/core-free-icons";
import HomeLogo from "@/components/home/HomeLogo";
import { COMPANY, type Testimonial } from "@/components/home/home-data";

/**
 * Testimonials, Spotlight: the names sit in a row (a tint slides to the chosen
 * one; the row scrolls sideways on tablet and phone), and the chosen person's
 * quote sits on the page below it, with no card: where we worked together,
 * the quote, then the person and their LinkedIn. Approved in preview v12.
 */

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
  const [cur, setCur] = useState(0);
  const picks = useRef<(HTMLButtonElement | null)[]>([]);
  const ind = useRef<HTMLSpanElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const place = useCallback(
    (instant: boolean) => {
      const b = picks.current[cur];
      const el = ind.current;
      if (!b || !el || !b.offsetWidth) return;
      if (instant) el.style.transition = "none";
      el.style.width = `${b.offsetWidth}px`;
      el.style.height = `${b.offsetHeight}px`;
      el.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`;
      if (instant) {
        void el.offsetWidth;
        el.style.transition = "";
      }
    },
    [cur]
  );

  useLayoutEffect(() => place(!moved.current), [place]);
  useEffect(() => {
    const onResize = () => place(true);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => place(true));
    return () => window.removeEventListener("resize", onResize);
  }, [place]);

  const show = (i: number, focus = false) => {
    const n = items.length;
    const k = (i + n) % n;
    if (k === cur) return;
    moved.current = true;
    setCur(k);
    const b = picks.current[k];
    if (focus) b?.focus();
    const r = row.current;
    if (b && r && r.scrollWidth > r.clientWidth) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      r.scrollTo({ left: Math.max(0, b.offsetLeft - 20), behavior: reduce ? "auto" : "smooth" });
    }
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (k) {
      e.preventDefault();
      show(i + k, true);
    }
  };

  return (
    <section id="testimonials" className="h-tm" aria-labelledby="h-tm">
      <h2 className="cs-h2" id="h-tm">
        Testimonials
      </h2>
      <div className="tm tm-s">
        <div ref={row} className="tm-people" role="tablist" aria-label="Testimonials">
          <span ref={ind} className="tm-people-ind" aria-hidden />
          {items.map((t, i) => (
            <button
              key={t.name + i}
              ref={(el) => {
                picks.current[i] = el;
              }}
              type="button"
              role="tab"
              className="tm-pick"
              id={`tm-tab-${i}`}
              aria-controls={`tm-say-${i}`}
              aria-selected={cur === i}
              tabIndex={cur === i ? 0 : -1}
              onClick={() => show(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <Avatar t={t} size={32} />
              <span className="tm-name">{t.short ?? t.name}</span>
            </button>
          ))}
        </div>
        <div className="tm-stage-e">
          {items.map((t, i) => (
            <figure
              key={t.name + i}
              className="tm-say"
              id={`tm-say-${i}`}
              role="tabpanel"
              aria-labelledby={`tm-tab-${i}`}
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
      </div>
    </section>
  );
}
