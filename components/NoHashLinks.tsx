"use client";

import { useEffect } from "react";

/**
 * Keeps the address bar free of #fragments on every page. An in-page link
 * (href="#section", or this same page with a #section) scrolls to its target
 * without writing the fragment into the URL; the skip link moves focus to the
 * main content the same way. An old shared link that still arrives with a
 * #fragment opens where it points, then the fragment is removed.
 */
export default function NoHashLinks() {
  useEffect(() => {
    const strip = () => {
      if (!location.hash) return;
      try {
        history.replaceState(history.state, "", location.pathname + location.search);
      } catch {
        /* no-op */
      }
    };
    // let the page open at the old #section first, then tidy the address
    const t = window.setTimeout(strip, 400);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const raw = a.getAttribute("href") || "";
      if (!raw.includes("#")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
      e.preventDefault();
      const id = decodeURIComponent(url.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!el) {
        if (!id || id === "top") window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        return;
      }
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (!el.matches("a, button, input, select, textarea, [tabindex]")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", strip);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", strip);
    };
  }, []);
  return null;
}
