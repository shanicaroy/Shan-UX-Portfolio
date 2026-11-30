"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { AiMagicIcon, Building03Icon, SquareLock02Icon } from "@hugeicons/core-free-icons";
import { CORPORATE, PERSONAL, type HomeCard } from "@/components/home/home-data";

/**
 * Selected work: Corporate work and Personal builds, as two tabs (the open one
 * filled). Switching shows the new list before hiding the old one, so the page
 * never jumps. Cover videos load near the viewport and play only while
 * visible in the open tab.
 */

const TABS = [
  { id: "corporate", hash: "corporate-work", label: "Corporate work", icon: Building03Icon, cards: CORPORATE },
  { id: "personal", hash: "personal-builds", label: "Personal builds", icon: AiMagicIcon, cards: PERSONAL },
];

function Cover({ card }: { card: HomeCard }) {
  if (card.shan) {
    return (
      <div className="h-cover" role="img" aria-label="Shan 2.0 cover: a glowing yellow orb with two white eyes">
        <div className="shan-stage" aria-hidden>
          <span className="shan-orb">
            <i />
            <i />
          </span>
          <span className="shan-word">
            <b>Shan 2.0</b>
            <span>An AI agent that answers on my behalf</span>
          </span>
        </div>
      </div>
    );
  }
  if (card.image) {
    return (
      <div className="h-cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/covers/${card.image}`} alt={`${card.title}, case study cover`} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className="h-cover">
      <video
        muted
        loop
        playsInline
        preload="none"
        poster={`/covers/${card.video}.jpg`}
        data-src={`/covers/${card.video}.mp4`}
        aria-label={`${card.title}, case study cover`}
      />
    </div>
  );
}

function Card({ card, index, animate }: { card: HomeCard; index: number; animate: boolean }) {
  const body = (
    <>
      <Cover card={card} />
      <div className="h-cap">
        <p className="h-meta">{card.meta}</p>
        <div className="h-titlerow">
          <h3 className="h-title">{card.title}</h3>
          {card.nda ? (
            <span className="h-nda" aria-label="Under NDA">
              <HugeiconsIcon icon={SquareLock02Icon} size={14} strokeWidth={1.5} aria-hidden />
              NDA
            </span>
          ) : null}
        </div>
      </div>
    </>
  );
  const cls = `h-card${animate ? " is-in" : ""}`;
  const style = { ["--i" as string]: index };
  // no case study page yet: the card is shown, but it is not a link
  if (!card.href) {
    return (
      <div className={`${cls} is-static`} style={style}>
        {body}
      </div>
    );
  }
  return card.external ? (
    <a className={cls} style={style} href={card.href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <Link className={cls} style={style} href={card.href}>
      {body}
    </Link>
  );
}

export default function HomeWork() {
  const [open, setOpen] = useState(0);
  const [animate, setAnimate] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const indRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const seen = useRef(new WeakMap<Element, boolean>());

  const moveInd = useCallback((instant: boolean) => {
    const tab = tabRefs.current[open];
    const ind = indRef.current;
    if (!tab || !ind) return;
    if (instant) ind.style.transition = "none";
    ind.style.width = `${tab.offsetWidth}px`;
    ind.style.transform = `translateX(${tab.offsetLeft}px)`;
    if (instant) {
      void ind.offsetWidth;
      ind.style.transition = "";
    }
  }, [open]);

  // Open the tab named in the address (#personal-builds), once.
  useEffect(() => {
    const i = TABS.findIndex((t) => `#${t.hash}` === window.location.hash);
    if (i > 0) {
      setOpen(i);
      requestAnimationFrame(() => sectionRef.current?.scrollIntoView());
    }
  }, []);

  useLayoutEffect(() => {
    moveInd(!animate);
  }, [moveInd, animate]);
  useEffect(() => {
    const onResize = () => moveInd(true);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => moveInd(true));
    return () => window.removeEventListener("resize", onResize);
  }, [moveInd]);

  // Cover videos: load near the viewport, play only while visible in the open tab.
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sync = (v: HTMLVideoElement) => {
      const visible = seen.current.get(v) && !v.closest("[hidden]");
      if (visible && !reduce) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    };
    const videos = [...root.querySelectorAll<HTMLVideoElement>(".h-cover video")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          seen.current.set(en.target, en.isIntersecting);
          sync(en.target as HTMLVideoElement);
        }),
      { rootMargin: "120px 0px", threshold: 0.2 }
    );
    videos.forEach((v) => io.observe(v));
    videos.forEach(sync);
    return () => io.disconnect();
  }, [open]);

  const select = (i: number, focus = false) => {
    if (i === open) return;
    const y = window.scrollY;
    setAnimate(true);
    setOpen(i);
    requestAnimationFrame(() => {
      if (Math.abs(window.scrollY - y) > 1) window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
    });
    if (focus) tabRefs.current[i]?.focus();
    try {
      history.replaceState(null, "", `#${TABS[i].hash}`);
    } catch {
      /* no-op */
    }
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = TABS.length;
    let k: number | null = null;
    if (e.key === "ArrowRight") k = (i + 1) % n;
    else if (e.key === "ArrowLeft") k = (i - 1 + n) % n;
    else if (e.key === "Home") k = 0;
    else if (e.key === "End") k = n - 1;
    if (k !== null) {
      e.preventDefault();
      select(k, true);
    }
  };

  return (
    <section ref={sectionRef} id="work" className="h-work" data-tab-style="c" aria-labelledby="h-work">
      <h2 className="cs-h2" id="h-work">
        Selected work
      </h2>
      <div className="h-tabs" role="tablist" aria-label="Selected work">
        <span ref={indRef} className="h-tab-ind" aria-hidden />
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            className="h-tab"
            aria-controls={`panel-${t.id}`}
            aria-selected={open === i}
            tabIndex={open === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="h-tab-ic">
              <HugeiconsIcon icon={t.icon} size={16} strokeWidth={1.5} aria-hidden />
            </span>
            {t.label}
            <span className="h-count">{t.cards.length}</span>
          </button>
        ))}
      </div>
      {TABS.map((t, i) => (
        <div
          key={t.id}
          className="h-panel"
          id={`panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          tabIndex={0}
          hidden={open !== i}
        >
          <div className="h-grid">
            {t.cards.map((c, k) => (
              <Card key={`${t.id}-${k}-${open === i}`} card={c} index={k} animate={animate && open === i} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
