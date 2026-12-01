"use client";

import { useEffect } from "react";

/**
 * Section headings carry a 3px purple chip on their left. Once this runs, each
 * chip starts flat and rises from the bottom the first time its heading
 * scrolls into view (CSS: html.cs-chip-ready, .cs-h2.is-drawn). Without
 * JavaScript, or with reduced motion, the chips simply show.
 */
export default function HeadingChips() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const heads = [...document.querySelectorAll<HTMLElement>(".cs-section .cs-h2")];
    if (!heads.length || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("cs-chip-ready");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-drawn");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.6 }
    );
    heads.forEach((h) => io.observe(h));
    return () => {
      io.disconnect();
      root.classList.remove("cs-chip-ready");
    };
  }, []);
  return null;
}
