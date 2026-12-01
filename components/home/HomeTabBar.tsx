"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { DashboardSquare01Icon, File01Icon, QuillWrite01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { ContrastIcon, useThemeState } from "@/components/case/CaseTheme";
import { RESUME } from "@/components/home/home-data";

/**
 * Phone navigation: a floating bottom bar (Work, About, Resume, Theme). One
 * highlight slides to the active item; Theme (the contrast icon) opens the
 * Dubai, UAE dial.
 */
export default function HomeTabBar({ current = "work" }: { current?: "work" | "about" | "writing" }) {
  const { open, toggle } = useThemeState();
  const barRef = useRef<HTMLElement>(null);
  const indRef = useRef<HTMLSpanElement>(null);
  const workRef = useRef<HTMLAnchorElement>(null);
  const aboutRef = useRef<HTMLAnchorElement>(null);
  const writingRef = useRef<HTMLAnchorElement>(null);
  const themeRef = useRef<HTMLButtonElement>(null);

  const move = useCallback((instant: boolean) => {
    const bar = barRef.current;
    const ind = indRef.current;
    const el = open
      ? themeRef.current
      : current === "about"
        ? aboutRef.current
        : current === "writing"
          ? writingRef.current
          : workRef.current;
    if (!bar || !ind || !el || getComputedStyle(bar).display === "none") return;
    if (instant) ind.style.transition = "none";
    ind.style.width = `${el.offsetWidth}px`;
    ind.style.transform = `translateX(${el.offsetLeft}px)`;
    if (instant) {
      void ind.offsetWidth;
      ind.style.transition = "";
    }
  }, [open, current]);

  useLayoutEffect(() => move(false), [move]);
  useEffect(() => {
    const onResize = () => move(true);
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(() => move(true));
    move(true);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav ref={barRef} className="h-tabbar" aria-label="Site">
      <span ref={indRef} className="h-tabbar-ind" aria-hidden />
      <Link
        ref={workRef}
        href="/"
        aria-current={current === "work" ? "page" : undefined}
        className={!open && current === "work" ? "is-on" : ""}
      >
        <HugeiconsIcon icon={DashboardSquare01Icon} size={24} strokeWidth={1.5} aria-hidden />
        Work
      </Link>
      <Link
        ref={aboutRef}
        href="/about"
        aria-current={current === "about" ? "page" : undefined}
        className={!open && current === "about" ? "is-on" : ""}
      >
        <HugeiconsIcon icon={UserIcon} size={24} strokeWidth={1.5} aria-hidden />
        About
      </Link>
      <Link
        ref={writingRef}
        href="/writing"
        aria-current={current === "writing" ? "page" : undefined}
        className={!open && current === "writing" ? "is-on" : ""}
      >
        <HugeiconsIcon icon={QuillWrite01Icon} size={24} strokeWidth={1.5} aria-hidden />
        Writing
      </Link>
      <a href={RESUME} target="_blank" rel="noopener noreferrer">
        <HugeiconsIcon icon={File01Icon} size={24} strokeWidth={1.5} aria-hidden />
        Resume
      </a>
      <button
        ref={themeRef}
        type="button"
        data-open-dial=""
        aria-expanded={open}
        aria-controls="cs-theme-panel"
        className={open ? "is-on" : ""}
        onClick={toggle}
      >
        <ContrastIcon size={24} />
        Theme
      </button>
    </nav>
  );
}
