"use client";

import { useEffect } from "react";

/**
 * Site Guard: makes casual copying of the site harder (the same layers as on
 * shanicaroy.com). It cannot make a website copy-proof; it closes the easy
 * ways in, on every device, and tells people when something is blocked.
 *
 * Owner pass: sign in at /owner (COMMENTS_OWNER_PASSWORD). The server checks
 * the sign-in cookie, and for the owner every block below switches off in
 * that browser. There is no switch in the page's code anymore.
 */

const CANONICAL = "https://work.shanicaroy.com";
const PROTECTED_NOTE = "Content on this site is protected";

function hostAllowed(host: string) {
  if (!host) return false;
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
  if (host === "shanicaroy.com" || host.endsWith(".shanicaroy.com")) return true;
  // this project's own Vercel addresses (previews and production)
  return host.endsWith(".vercel.app") && host.startsWith("shan-ux-portfolio");
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

function isField(target: EventTarget | null) {
  return target instanceof Element && !!target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])");
}

const LOCK_SVG =
  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

export default function SiteGuard() {
  useEffect(() => {
    const w = window as unknown as { __srGuard?: boolean };
    if (w.__srGuard) return;
    w.__srGuard = true;
    const doc = document;
    const off: Array<() => void> = [];
    const on = <K extends keyof DocumentEventMap>(type: K, fn: (e: DocumentEventMap[K]) => void) => {
      doc.addEventListener(type, fn, true);
      off.push(() => doc.removeEventListener(type, fn, true));
    };

    // 1. A copy of the site saved to a computer or hosted anywhere else sends visitors to the real one
    if (location.protocol === "file:" || !hostAllowed(location.hostname)) {
      location.replace(CANONICAL + location.pathname);
      return;
    }

    // 2. The site can't be shown inside someone else's page (the server also forbids it)
    if (window.top !== window.self) {
      const anc = (location as Location & { ancestorOrigins?: DOMStringList }).ancestorOrigins;
      const parentHost = anc && anc.length ? hostOf(anc[anc.length - 1]) : hostOf(doc.referrer);
      if (!hostAllowed(parentHost)) {
        try {
          (window.top as Window).location.href = location.href;
        } catch {
          doc.documentElement.style.display = "none";
        }
        return;
      }
    }

    // 3. A note for anyone who opens the console
    console.log(
      "%cThis site's design, code and content are © Shanica Roy. Please don't copy them.",
      "font: 600 14px Inter, sans-serif; color: #7a5ab2"
    );

    // the old ?sr-owner switch is gone; clear what it left behind
    try {
      localStorage.removeItem("sr-owner");
    } catch {
      /* no-op */
    }

    // 4. The protected-content note: a small toast in the site's own style (.ft-toast),
    //    shown when right-click, copy, an image drag or a blocked shortcut is tried
    let toast: HTMLParagraphElement | null = null;
    let toastTimer = 0;
    const note = () => {
      const host = doc.querySelector(".cs-home") ?? doc.body;
      if (!toast) {
        toast = doc.createElement("p");
        toast.className = "ft-toast sr-guard-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        toast.innerHTML = `${LOCK_SVG}<span>${PROTECTED_NOTE}</span>`;
      }
      if (toast.parentNode !== host) host.appendChild(toast);
      window.clearTimeout(toastTimer);
      requestAnimationFrame(() => toast?.classList.add("is-on"));
      toastTimer = window.setTimeout(() => toast?.classList.remove("is-on"), 2200);
    };
    off.push(() => {
      window.clearTimeout(toastTimer);
      toast?.remove();
      toast = null;
    });

    // 5. Every device: no right-click or long-press menu, no selecting or copying page
    //    text, nothing dragged off the page. Form fields work as normal.
    const block = (e: Event) => {
      if (!isField(e.target)) e.preventDefault();
    };
    const blockAndNote = (e: Event) => {
      if (isField(e.target)) return;
      e.preventDefault();
      note();
    };
    on("contextmenu", blockAndNote);
    on("copy", blockAndNote);
    on("cut", blockAndNote);
    on("dragstart", blockAndNote);
    on("selectstart", block); // a plain click starts a selection too, so no note here
    const style = doc.createElement("style");
    style.textContent =
      "body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,select,[contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}img,video{-webkit-user-drag:none;-webkit-touch-callout:none}";
    doc.head.appendChild(style);
    off.push(() => style.remove());

    // 6. No inspect, view-source or save-page shortcuts (desktops and tablets with keyboards)
    on("keydown", (e) => {
      const mod = e.ctrlKey || e.metaKey;
      const c = e.code;
      const devtools =
        e.key === "F12" ||
        (mod && e.shiftKey && ["KeyI", "KeyJ", "KeyC", "KeyK", "KeyE", "KeyM"].includes(c)) ||
        (e.metaKey && e.altKey && ["KeyI", "KeyJ", "KeyC", "KeyU"].includes(c));
      const source = mod && !e.shiftKey && !e.altKey && ["KeyU", "KeyS"].includes(c);
      if (devtools || source) {
        e.preventDefault();
        e.stopPropagation();
        note();
      }
    });

    // 7. Desktop only: if the developer tools are opened from the browser menu, the page keeps
    //    pausing, and once it resumes the page content is taken out until they close. Phones
    //    and tablets skip this: they have no developer tools, and a slow phone could trip it.
    if (window.matchMedia("(pointer: fine)").matches) {
      let hidden: { node: Element; parent: Node; next: Node | null } | null = null;
      let notice: HTMLDivElement | null = null;
      const hide = () => {
        if (hidden) return;
        const main = doc.getElementById("main");
        if (!main || !main.parentNode) return;
        hidden = { node: main, parent: main.parentNode, next: main.nextSibling };
        main.remove();
        notice = doc.createElement("div");
        notice.setAttribute(
          "style",
          "position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;background:#0f0f11;color:rgba(255,255,255,0.68);font:500 16px/1.5 Inter,system-ui,sans-serif;text-align:center;z-index:2147483647"
        );
        notice.textContent = "Inspecting is turned off on this site. Close the developer tools to keep browsing.";
        doc.body.appendChild(notice);
        try {
          console.clear();
        } catch {
          /* no-op */
        }
      };
      const show = () => {
        if (!hidden) return;
        hidden.parent.insertBefore(hidden.node, hidden.next && hidden.next.parentNode === hidden.parent ? hidden.next : null);
        hidden = null;
        notice?.remove();
        notice = null;
      };
      const pause = (() => {
        try {
          return new Function("debugger") as () => void;
        } catch {
          return () => {};
        }
      })();
      const timer = window.setInterval(() => {
        const t = performance.now();
        pause();
        if (performance.now() - t > 120) hide();
        else show();
      }, 1500);
      off.push(() => {
        window.clearInterval(timer);
        show();
      });
    }

    const stop = () => {
      w.__srGuard = false;
      off.forEach((f) => f());
    };

    // 8. Owner pass: the server says whether this browser is signed in as the owner
    let alive = true;
    fetch("/api/owner", { cache: "no-store", credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { owner?: boolean } | null) => {
        if (alive && d?.owner) stop();
      })
      .catch(() => {
        /* stays protected */
      });

    return () => {
      alive = false;
      stop();
    };
  }, []);

  return null;
}
