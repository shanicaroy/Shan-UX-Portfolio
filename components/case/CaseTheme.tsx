"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, Moon02Icon, RefreshIcon, Sun03Icon, SunCloud02Icon } from "@hugeicons/core-free-icons";

/**
 * Light / Warm / Dark theme, on Dubai time.
 *
 * By default the page follows the time in Dubai: Light from 07:00 to 17:00,
 * Dark from 20:00 to 05:00, Warm in between. The bottom-right button (one
 * contrast icon; its filled half turns with the theme) opens a
 * panel titled "Dubai, UAE" with the live time and a three-stop dial. Picking a
 * stop holds that theme for the browser session; the reset button goes back to
 * Dubai time. The live clock in the top bar (DubaiClock) opens the same panel.
 *
 * The theme is written to html[data-cs-theme], which the stylesheet reads, and
 * the browser tab icon follows it (white with a black smile on Light and Warm,
 * black with a white smile on Dark).
 */

export type CsTheme = "light" | "warm" | "dark";
const THEMES: CsTheme[] = ["light", "warm", "dark"];
const NAMES: Record<CsTheme, string> = { light: "Light theme", warm: "Warm theme", dark: "Dark theme" };
const SHORT: Record<CsTheme, string> = { light: "Light", warm: "Warm", dark: "Dark" };
const ICONS = { light: Sun03Icon, warm: SunCloud02Icon, dark: Moon02Icon } as const;
const KEY = "cs-theme";
const EV_TOGGLE = "cs-dial-toggle";
const EV_STATE = "cs-dial-state";
const EV_THEME = "cs-theme-change";

export const themeForHour = (h: number): CsTheme => (h >= 7 && h < 17 ? "light" : h >= 20 || h < 5 ? "dark" : "warm");

export function dubaiNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "00";
  return { hour: Number(get("hour")), hms: `${get("hour")}:${get("minute")}:${get("second")}` };
}

/** Runs before the page paints, so the first frame is already in the right theme. */
const themeScript = `(function(){try{var t=null;try{t=sessionStorage.getItem("${KEY}")}catch(e){}if(t!=="light"&&t!=="warm"&&t!=="dark"){var h=+new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Dubai",hour:"numeric",hourCycle:"h23"}).format(new Date());t=(h>=7&&h<17)?"light":((h>=20||h<5)?"dark":"warm")}document.documentElement.setAttribute("data-cs-theme",t);var ls=document.querySelectorAll('link[rel~="icon"][type="image/svg+xml"]');for(var i=0;i<ls.length;i++)ls[i].href=t==="dark"?"/icon-dark.svg":"/icon.svg"}catch(e){}})();`;

export function CaseThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}

/** The browser tab icon follows the theme. */
function setTabIcon(t: CsTheme) {
  const href = t === "dark" ? "/icon-dark.svg" : "/icon.svg";
  const links = document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"][type="image/svg+xml"]');
  if (!links.length) {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/svg+xml";
    link.href = href;
    document.head.appendChild(link);
    return;
  }
  links.forEach((l) => {
    l.href = href;
  });
}

/** The time in Dubai, updated on every second. */
export function useDubaiClock() {
  const [clock, setClock] = useState<{ hour: number; hms: string } | null>(null);
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setClock(dubaiNow());
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);
  return clock;
}

/** Follows the theme and whether the dial is open, for the top-bar clock and the phone bar. */
export function useThemeState() {
  const [theme, setTheme] = useState<CsTheme>("light");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = document.documentElement.getAttribute("data-cs-theme") as CsTheme | null;
    if (t && THEMES.includes(t)) setTheme(t);
    const onTheme = (e: Event) => setTheme((e as CustomEvent<CsTheme>).detail);
    const onState = (e: Event) => setOpen((e as CustomEvent<boolean>).detail);
    window.addEventListener(EV_THEME, onTheme);
    window.addEventListener(EV_STATE, onState);
    return () => {
      window.removeEventListener(EV_THEME, onTheme);
      window.removeEventListener(EV_STATE, onState);
    };
  }, []);
  return { theme, open, toggle: () => window.dispatchEvent(new CustomEvent(EV_TOGGLE)) };
}

/** The theme button's icon: a half-filled circle whose filled half turns with the theme (Light 0°, Warm 90°, Dark 180°). */
export function ContrastIcon({ size = 20 }: { size?: number }) {
  return (
    <span className="ti" aria-hidden>
      <svg className="ti-contrast" viewBox="0 0 24 24" width={size} height={size} fill="none" focusable="false">
        <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.5" />
        <g className="ti-rot">
          <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
        </g>
      </svg>
    </span>
  );
}

export function ThemeIcon({ theme, size }: { theme: CsTheme; size: number }) {
  // keyed by theme, so the icon turns in when the theme changes
  return (
    <span key={theme} className="cs-theme-ic" aria-hidden>
      <HugeiconsIcon icon={ICONS[theme]} size={size} strokeWidth={1.5} />
    </span>
  );
}

/** The live Dubai time for the top bar; it opens the dial. */
export function DubaiClock() {
  const clock = useDubaiClock();
  const { theme, open, toggle } = useThemeState();
  return (
    <button
      type="button"
      className="h-place"
      data-open-dial=""
      aria-expanded={open}
      aria-controls="cs-theme-panel"
      aria-label="Dubai time. Change the page theme"
      onClick={toggle}
    >
      <ThemeIcon theme={theme} size={15} />
      <span className="h-place-text">
        Dubai, <time suppressHydrationWarning>{clock ? clock.hms : "--:--:--"}</time> GST
      </span>
    </button>
  );
}

// Dial geometry (SVG units): a 96px-radius half circle centred on (120, 125).
const W = 240;
const H = 125;
const CX = 120;
const CY = 125;
const R = 96;
const ANGLE = [Math.PI, Math.PI / 2, 0]; // Light on the left, Warm at the top, Dark on the right
const STOPS: { t: CsTheme; left: string; top: string }[] = [
  { t: "light", left: "24%", top: "78%" },
  { t: "warm", left: "50%", top: "52%" },
  { t: "dark", left: "76%", top: "78%" },
];

export function ThemeDial() {
  const [theme, setTheme] = useState<CsTheme | null>(null);
  const [manual, setManual] = useState(false);
  const [open, setOpen] = useState(false);
  const [angle, setAngle] = useState(Math.PI);
  const clock = useDubaiClock();
  const rootRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const angleRef = useRef(Math.PI);
  const anim = useRef(0);
  const dragging = useRef(false);
  const reduce = useRef(false);

  const placeAt = (a: number) => {
    angleRef.current = a;
    setAngle(a);
  };
  // the handle travels along the arc, not across it
  const glide = useCallback((to: number) => {
    cancelAnimationFrame(anim.current);
    const from = angleRef.current;
    const start = performance.now();
    const dur = reduce.current ? 0 : 460;
    const step = (now: number) => {
      const k = dur ? Math.min(1, (now - start) / dur) : 1;
      const e = 1 - Math.pow(1 - k, 3);
      placeAt(from + (to - from) * e);
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  }, []);

  // Start: a theme picked earlier in this session, otherwise Dubai time.
  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let saved: CsTheme | null = null;
    try {
      const s = sessionStorage.getItem(KEY) as CsTheme | null;
      if (s && THEMES.includes(s)) saved = s;
    } catch {
      /* storage unavailable: follow Dubai time */
    }
    const t = saved ?? themeForHour(dubaiNow().hour);
    setTheme(t);
    setManual(Boolean(saved));
    placeAt(ANGLE[THEMES.indexOf(t)]);
  }, []);

  // Follow Dubai time until the visitor picks a theme.
  useEffect(() => {
    if (manual || !theme || !clock) return;
    const t = themeForHour(clock.hour);
    if (t !== theme) {
      setTheme(t);
      glide(ANGLE[THEMES.indexOf(t)]);
    }
  }, [clock, manual, theme, glide]);

  // Apply the theme and the tab icon; tell the clock and the phone bar.
  useEffect(() => {
    if (!theme) return;
    document.documentElement.setAttribute("data-cs-theme", theme);
    setTabIcon(theme);
    window.dispatchEvent(new CustomEvent(EV_THEME, { detail: theme }));
  }, [theme]);
  useEffect(
    () => () => {
      document.documentElement.removeAttribute("data-cs-theme");
      setTabIcon("light");
    },
    []
  );

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(EV_STATE, { detail: open }));
    if (open) rangeRef.current?.focus({ preventScroll: true });
  }, [open]);

  // Opened from the top-bar clock (or the phone bar); closes on outside click or Escape.
  useEffect(() => {
    const onToggle = () => setOpen((o) => !o);
    window.addEventListener(EV_TOGGLE, onToggle);
    return () => window.removeEventListener(EV_TOGGLE, onToggle);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: globalThis.PointerEvent) => {
      const target = e.target as Element;
      if (rootRef.current?.contains(target) || target.closest?.("[data-open-dial]")) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const choose = useCallback((t: CsTheme) => {
    setTheme(t);
    setManual(true);
    try {
      sessionStorage.setItem(KEY, t);
    } catch {
      /* the choice still applies to this page */
    }
  }, []);

  const reset = () => {
    try {
      sessionStorage.removeItem(KEY);
    } catch {
      /* nothing saved */
    }
    setManual(false);
    const t = themeForHour(dubaiNow().hour);
    setTheme(t);
    glide(ANGLE[THEMES.indexOf(t)]);
  };

  const pointerAngle = (e: PointerEvent<HTMLDivElement>) => {
    const r = dialRef.current!.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const py = ((e.clientY - r.top) / r.height) * H;
    let a = Math.atan2(CY - py, px - CX);
    if (a < 0) a = px < CX ? Math.PI : 0;
    return a;
  };
  const nearest = (a: number) =>
    THEMES[[0, 1, 2].reduce((best, i) => (Math.abs(ANGLE[i] - a) < Math.abs(ANGLE[best] - a) ? i : best), 0)];

  const onDialDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    cancelAnimationFrame(anim.current);
    const a = pointerAngle(e);
    placeAt(a);
    const t = nearest(a);
    if (t !== theme) choose(t);
  };
  const onDialMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const a = pointerAngle(e);
    placeAt(a);
    const t = nearest(a);
    if (t !== theme) choose(t);
  };
  const onDialUp = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (theme) {
      choose(theme);
      glide(ANGLE[THEMES.indexOf(theme)]);
    }
  };

  const current = theme ?? "light";
  const hx = CX + R * Math.cos(angle);
  const hy = CY - R * Math.sin(angle);

  return (
    <div className="cs-theme" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className={`cs-theme-trigger${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="cs-theme-panel"
        onClick={() => setOpen((o) => !o)}
      >
        <ContrastIcon size={20} />
        <span className="cs-sr">Change the page theme</span>
      </button>

      <div
        id="cs-theme-panel"
        className={`cs-theme-panel${open ? " is-open" : ""}`}
        role="dialog"
        aria-label="Page theme"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="cs-theme-head">
          <p className="cs-theme-title">Dubai, UAE</p>
          <button type="button" className="cs-theme-reset" onClick={reset} aria-label="Match the time in Dubai">
            <HugeiconsIcon icon={RefreshIcon} size={19} strokeWidth={1.5} aria-hidden />
          </button>
        </div>

        <div className="cs-theme-details">
          <p>
            <HugeiconsIcon icon={Clock01Icon} size={16} strokeWidth={1.5} aria-hidden />
            <span suppressHydrationWarning>{clock ? `${clock.hms} GST` : "--:--:-- GST"}</span>
          </p>
          <p>
            <ThemeIcon theme={current} size={16} />
            <span>{NAMES[current]}</span>
          </p>
        </div>

        <div
          ref={dialRef}
          className="cs-theme-dial"
          onPointerDown={onDialDown}
          onPointerMove={onDialMove}
          onPointerUp={onDialUp}
          onPointerCancel={onDialUp}
        >
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
            <path className="cs-theme-track" d={`M${CX - R} ${CY} A${R} ${R} 0 0 1 ${CX + R} ${CY}`} />
            <g className="cs-theme-dots">
              <circle cx={CX - R} cy={CY} r="3" />
              <circle cx={CX} cy={CY - R} r="3" />
              <circle cx={CX + R} cy={CY} r="3" />
            </g>
          </svg>
          {STOPS.map((s) => (
            <span
              key={s.t}
              className={`cs-theme-stop${s.t === current ? " is-active" : ""}`}
              style={{ left: s.left, top: s.top }}
              aria-hidden
            >
              {SHORT[s.t]}
            </span>
          ))}
          <span className="cs-theme-handle" aria-hidden style={{ left: `${(hx / W) * 100}%`, top: `${(hy / H) * 100}%` }} />
          <label className="cs-sr" htmlFor="cs-theme-range">
            Page theme
          </label>
          <input
            ref={rangeRef}
            id="cs-theme-range"
            type="range"
            min={0}
            max={2}
            step={1}
            value={THEMES.indexOf(current)}
            aria-valuetext={NAMES[current]}
            onChange={(e) => {
              const t = THEMES[Number(e.target.value)];
              choose(t);
              glide(ANGLE[THEMES.indexOf(t)]);
            }}
          />
        </div>
      </div>
    </div>
  );
}

export const caseThemeCss = `
/* bottom-right button: one contrast icon whose filled half turns with the theme; flat, no shadow */
.cs-theme{ position:fixed; right:18px; bottom:18px; z-index:60; font-family:var(--inter); color:var(--cs-ink); }
.cs-theme-trigger{
  position:relative; display:grid; place-items:center; width:40px; height:40px; padding:0; cursor:pointer;
  border:0.5px solid color-mix(in srgb, var(--cs-ink) 24%, transparent); border-radius:var(--r-group, 12px);
  background:color-mix(in srgb, var(--cs-bg) 52%, transparent);
  -webkit-backdrop-filter:blur(14px) saturate(1.15); backdrop-filter:blur(14px) saturate(1.15);
  color:var(--cs-ink);
  transition:opacity 220ms, transform 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 240ms;
}
.cs-theme-trigger:hover{ background:color-mix(in srgb, var(--cs-ink) 7%, var(--cs-bg)); }
.cs-theme-trigger:focus-visible{ outline:2px solid var(--accent); outline-offset:3px; }
.cs-theme-trigger.is-open{ opacity:0; pointer-events:none; transform:scale(0.72); }
.ti{ display:grid; place-items:center; width:20px; height:20px; transition:transform 360ms cubic-bezier(0.22, 1, 0.36, 1); }
.cs-theme-trigger:hover .ti{ transform:scale(1.08); }
.ti svg{ display:block; width:100%; height:100%; overflow:visible; }
.ti-contrast .ti-rot{ transform-box:view-box; transform-origin:12px 12px; transition:transform 640ms cubic-bezier(0.22, 1, 0.36, 1); }
html[data-cs-theme="warm"] .ti-contrast .ti-rot{ transform:rotate(90deg); }
html[data-cs-theme="dark"] .ti-contrast .ti-rot{ transform:rotate(180deg); }

/* panel: grows out of the bottom-right corner */
.cs-theme-panel{
  position:absolute; right:0; bottom:0; display:grid; gap:15px; width:min(304px, calc(100vw - 32px));
  padding:20px 20px 18px; border-radius:var(--r-panel, 32px);
  border:0.5px solid color-mix(in srgb, var(--cs-ink) 24%, transparent);
  background:linear-gradient(155deg, color-mix(in srgb, var(--cs-bg) 34%, transparent), transparent 62%), color-mix(in srgb, var(--cs-bg) 58%, transparent);
  box-shadow:0 22px 70px rgba(2, 7, 19, 0.28);
  -webkit-backdrop-filter:blur(24px) saturate(1.25); backdrop-filter:blur(24px) saturate(1.25);
  opacity:0; pointer-events:none; transform:scale(0.1); transform-origin:right bottom;
  transition:opacity 180ms, transform 480ms cubic-bezier(0.2, 0.9, 0.2, 1), background-color 500ms, border-color 500ms;
}
.cs-theme-panel.is-open{ opacity:1; pointer-events:auto; transform:scale(1); }
.cs-theme-head{ display:flex; align-items:center; justify-content:space-between; gap:12px; }
.cs-theme-title{ margin:0; min-height:25px; font-weight:650; font-size:23px; line-height:1.1; letter-spacing:-0.04em; color:var(--cs-ink); }
.cs-theme-reset{ display:grid; place-items:center; width:32px; height:32px; padding:0; border:0; background:transparent; color:color-mix(in srgb, var(--cs-ink) 74%, transparent); cursor:pointer; transition:color 180ms, transform 220ms; }
.cs-theme-reset:hover{ color:var(--cs-ink); transform:rotate(-30deg); }
.cs-theme-reset:focus-visible{ outline:1px solid currentColor; outline-offset:2px; border-radius:8px; }
.cs-theme-details{ display:grid; gap:8px; }
.cs-theme-details p{ margin:0; display:flex; align-items:center; gap:8px; min-height:16px; font-weight:500; font-size:12px; line-height:1.35; color:color-mix(in srgb, var(--cs-ink) 82%, transparent); }
.cs-theme-details p span{ font-variant-numeric:tabular-nums; }
.cs-theme-ic{ display:flex; animation:cs-ic-in 460ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes cs-ic-in{ from{ opacity:0; transform:rotate(-40deg) scale(0.7); } to{ opacity:1; transform:none; } }

/* half-circle dial with three stops */
.cs-theme-dial{ position:relative; width:min(240px, 100%); height:125px; margin:2px auto 0; border-radius:120px 120px 20px 20px; cursor:pointer; touch-action:none; user-select:none; }
.cs-theme-dial svg{ display:block; width:100%; height:100%; overflow:visible; }
.cs-theme-track{ fill:none; stroke:color-mix(in srgb, var(--cs-ink) 12%, transparent); stroke-linecap:round; stroke-width:14; }
.cs-theme-dots{ fill:color-mix(in srgb, var(--cs-ink) 28%, transparent); }
.cs-theme-stop{ position:absolute; transform:translate(-50%, -50%); font-weight:500; font-size:11px; line-height:1; color:var(--cs-muted); pointer-events:none; transition:color 300ms; }
.cs-theme-stop.is-active{ color:var(--cs-ink); font-weight:600; }
.cs-theme-handle{
  position:absolute; width:34px; height:34px; border-radius:50%; pointer-events:none; transform:translate(-50%, -50%);
  border:0.5px solid color-mix(in srgb, var(--cs-ink) 12%, transparent);
  background:color-mix(in srgb, white 92%, var(--cs-bg));
  box-shadow:0 0 0 2px color-mix(in srgb, var(--cs-ink) 4%, transparent), 0 3px 12px rgba(2, 7, 19, 0.16);
  transition:background-color 500ms;
}
.cs-theme-dial input{ position:absolute; top:50%; left:50%; width:1px; height:1px; margin:0; opacity:0.01; }
.cs-theme-dial:focus-within{ outline:1px solid color-mix(in srgb, var(--cs-ink) 48%, transparent); outline-offset:5px; }

/* live Dubai time in the top bar: opens the dial */
.h-place{ appearance:none; display:inline-flex; align-items:center; gap:6px; min-height:32px; padding:0; border:0; background:none; font:inherit; font-family:var(--inter); font-weight:500; font-size:12px; line-height:1.2; color:var(--cs-muted); cursor:pointer; transition:color 160ms; }
.h-place:hover{ color:var(--cs-ink); }
.h-place svg{ width:15px; height:15px; display:block; }
.h-place time{ font-variant-numeric:tabular-nums; }
.h-place-text{ white-space:nowrap; }
.h-place:focus-visible{ outline:2px solid var(--accent); outline-offset:3px; border-radius:4px; }

@media (prefers-reduced-motion: reduce){
  .cs-theme-trigger, .cs-theme-panel, .ti, .ti-contrast .ti-rot{ transition:none !important; }
  .cs-theme-ic{ animation:none; }
}
`;
