"use client";

import { useEffect } from "react";

/**
 * Site Guard: makes casual copying of the site harder (the same layers as on
 * shanicaroy.com). It cannot make a website copy-proof; it closes the easy
 * ways in.
 *
 * Owner pass: open any page with ?sr-owner=on to switch the desktop blocks off
 * in that browser, and ?sr-owner=off to switch them back on.
 */

const CANONICAL = "https://work.shanicaroy.com";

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

function ownerPass() {
  try {
    const q = new URLSearchParams(location.search).get("sr-owner");
    if (q === "on") localStorage.setItem("sr-owner", "1");
    if (q === "off") localStorage.removeItem("sr-owner");
    return localStorage.getItem("sr-owner") === "1";
  } catch {
    return false;
  }
}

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

    // 3. Nothing can be dragged off the page (images, videos, sections)
    on("dragstart", (e) => {
      if (!isField(e.target)) e.preventDefault();
    });

    // 4. A note for anyone who opens the console
    console.log(
      "%cThis site's design, code and content are © Shanica Roy. Please don't copy them.",
      "font: 600 14px Inter, sans-serif; color: #7a5ab2"
    );

    // Phones keep their normal long-press behaviour, and the owner can switch the rest off
    const stop = () => {
      w.__srGuard = false;
      off.forEach((f) => f());
    };
    if (!window.matchMedia("(pointer: fine)").matches || ownerPass()) return stop;

    // 5. Desktop: no right-click, no selecting or copying page text, no inspect,
    //    view-source or save-page shortcuts. Form fields work as normal.
    const block = (e: Event) => {
      if (!isField(e.target)) e.preventDefault();
    };
    on("contextmenu", block);
    on("selectstart", block);
    on("copy", block);
    on("cut", block);
    const style = doc.createElement("style");
    style.textContent =
      "body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea,select,[contenteditable]{-webkit-user-select:text;user-select:text}img,video{-webkit-user-drag:none}";
    doc.head.appendChild(style);
    off.push(() => style.remove());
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
      }
    });

    // 6. Inspector trap: if the developer tools are opened from the browser menu, the page
    //    keeps pausing, and once it resumes the page content is taken out until they close.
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

    return stop;
  }, []);

  return null;
}
