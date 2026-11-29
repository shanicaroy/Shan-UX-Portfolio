"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, Moon02Icon, RefreshIcon, Sun03Icon } from "@hugeicons/core-free-icons";

/**
 * Day/night theme for case-study pages.
 *
 * By default the page follows the visitor's local time: light from 6:00 to
 * 18:00, dark otherwise. The bottom-right button opens a panel with a
 * half-circle time dial (midnight on the left, noon at the top, midnight on
 * the right); dragging the handle previews any time of day and re-themes the
 * page. A preview lasts for the browser session; the reset button returns to
 * the visitor's own time. The theme is written to `html[data-cs-theme]`, which
 * the case-study stylesheet reads, and removed again when the page unmounts so
 * the rest of the site is unaffected.
 */

const STORAGE_KEY = "cs-preview-hour";
const DAY_START = 6;
const NIGHT_START = 18;

const isDayHour = (h: number) => h >= DAY_START && h < NIGHT_START;
const nowHour = () => {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
};
const snap = (h: number) => Math.min(23.75, Math.max(0, Math.round(h * 4) / 4));
const formatHour = (h: number) => {
  const hh = Math.floor(h) % 24;
  const mm = Math.round((h - Math.floor(h)) * 60);
  const suffix = hh < 12 ? "AM" : "PM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, "0")} ${suffix}`;
};

/** Runs before the page paints, so a night visit never flashes white. */
const themeScript = `(function(){try{var h=null;try{var s=sessionStorage.getItem("${STORAGE_KEY}");if(s){h=parseFloat(s)}}catch(e){}if(h===null||isNaN(h)){var d=new Date();h=d.getHours()+d.getMinutes()/60}document.documentElement.setAttribute("data-cs-theme",(h>=${DAY_START}&&h<${NIGHT_START})?"light":"dark")}catch(e){}})();`;

export function CaseThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeScript }} />;
}

// Dial geometry (SVG units): a 96px-radius half circle centred on (120, 125).
const W = 240;
const H = 125;
const CX = 120;
const CY = 125;
const R = 96;
const MILESTONES = Array.from({ length: 9 }, (_, i) => {
  const a = Math.PI - (i / 8) * Math.PI;
  return { x: CX + R * Math.cos(a), y: CY - R * Math.sin(a) };
});
const pointForHour = (h: number) => {
  const a = Math.PI - (h / 24) * Math.PI;
  return { x: CX + R * Math.cos(a), y: CY - R * Math.sin(a) };
};

export function ThemeDial() {
  const [hour, setHour] = useState<number | null>(null);
  const [manual, setManual] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dragging = useRef(false);

  // Initial hour: a saved preview, otherwise the visitor's local time.
  useEffect(() => {
    let saved: number | null = null;
    try {
      const s = sessionStorage.getItem(STORAGE_KEY);
      if (s) saved = parseFloat(s);
    } catch {
      /* storage unavailable: follow local time */
    }
    if (saved !== null && !Number.isNaN(saved)) {
      setHour(saved);
      setManual(true);
    } else {
      setHour(nowHour());
    }
  }, []);

  // Follow the clock while no preview is set.
  useEffect(() => {
    if (manual) return;
    const id = window.setInterval(() => setHour(nowHour()), 60_000);
    return () => window.clearInterval(id);
  }, [manual]);

  // Apply the theme; remove it when leaving the case study.
  useEffect(() => {
    if (hour === null) return;
    document.documentElement.setAttribute("data-cs-theme", isDayHour(hour) ? "light" : "dark");
  }, [hour]);
  useEffect(() => () => document.documentElement.removeAttribute("data-cs-theme"), []);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const preview = useCallback((h: number) => {
    const v = snap(h);
    setHour(v);
    setManual(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, String(v));
    } catch {
      /* preview still applies for this page */
    }
  }, []);

  const reset = () => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* nothing saved */
    }
    setManual(false);
    setHour(nowHour());
  };

  const hourFromPointer = (e: PointerEvent<HTMLDivElement>) => {
    const rect = dialRef.current!.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const py = ((e.clientY - rect.top) / rect.height) * H;
    let a = Math.atan2(CY - py, px - CX);
    if (a < 0) a = px < CX ? Math.PI : 0;
    return (1 - a / Math.PI) * 24;
  };

  const onDialDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    preview(hourFromPointer(e));
  };
  const onDialMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) preview(hourFromPointer(e));
  };
  const onDialUp = () => {
    dragging.current = false;
  };

  const onPanelKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  const h = hour ?? 12;
  const day = isDayHour(h);
  const handle = pointForHour(h);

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
        <span className="cs-theme-pulse" aria-hidden />
        <span className="cs-sr">Change day or night theme</span>
      </button>

      <div
        id="cs-theme-panel"
        className={`cs-theme-panel${open ? " is-open" : ""}`}
        role="dialog"
        aria-label="Day and night theme"
        aria-hidden={!open}
        inert={!open}
        onKeyDown={onPanelKey}
      >
        <div className="cs-theme-head">
          <p className="cs-theme-title">{hour === null ? "" : day ? "Day" : "Night"}</p>
          <button type="button" className="cs-theme-reset" onClick={reset} aria-label="Return to your local time">
            <HugeiconsIcon icon={RefreshIcon} size={19} strokeWidth={1.5} aria-hidden />
          </button>
        </div>

        <div className="cs-theme-details">
          <p>
            <HugeiconsIcon icon={day ? Sun03Icon : Moon02Icon} size={16} strokeWidth={1.5} aria-hidden />
            <span>{day ? "Light theme" : "Dark theme"}</span>
          </p>
          <p>
            <HugeiconsIcon icon={Clock01Icon} size={16} strokeWidth={1.5} aria-hidden />
            <span>{hour === null ? "" : `${formatHour(h)}, ${manual ? "preview" : "your local time"}`}</span>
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
              {MILESTONES.map((p, i) => (
                <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="2.5" />
              ))}
            </g>
          </svg>
          <span
            className="cs-theme-handle"
            aria-hidden
            style={{ left: `${(handle.x / W) * 100}%`, top: `${(handle.y / H) * 100}%` }}
          />
          <label className="cs-sr" htmlFor="cs-theme-range">
            Preview time of day
          </label>
          <input
            id="cs-theme-range"
            type="range"
            min={0}
            max={23.75}
            step={0.25}
            value={snap(h)}
            aria-valuetext={`${formatHour(h)}, ${day ? "light" : "dark"} theme`}
            onChange={(e) => preview(parseFloat(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
}

export const caseThemeCss = `
/* bottom-right trigger: glass square with a pulsing dot */
.cs-theme{ position:fixed; right:18px; bottom:18px; z-index:60; font-family:var(--inter); color:var(--cs-ink); }
.cs-theme-trigger{
  position:relative; display:grid; place-items:center; width:30px; height:30px; padding:0; cursor:pointer;
  border:0.5px solid color-mix(in srgb, var(--cs-ink) 24%, transparent); border-radius:10px;
  background:color-mix(in srgb, var(--cs-bg) 52%, transparent);
  box-shadow:0 8px 26px color-mix(in srgb, var(--cs-ink) 10%, transparent);
  -webkit-backdrop-filter:blur(14px) saturate(1.15); backdrop-filter:blur(14px) saturate(1.15);
  color:var(--cs-ink);
  transition:opacity 220ms, transform 360ms cubic-bezier(0.22, 1, 0.36, 1), background-color 500ms;
}
.cs-theme-trigger:hover, .cs-theme-trigger:focus-visible{ transform:scale(1.08); }
.cs-theme-trigger:focus-visible{ outline:1px solid currentColor; outline-offset:5px; }
.cs-theme-trigger.is-open{ opacity:0; pointer-events:none; transform:scale(0.72); }
.cs-theme-pulse{ position:relative; width:8px; height:8px; border-radius:999px; background:currentColor; box-shadow:0 0 14px color-mix(in srgb, currentColor 36%, transparent); }
.cs-theme-pulse::after{ content:""; position:absolute; inset:-7px; border:1px solid; border-radius:inherit; opacity:0.42; animation:cs-theme-pulse 1800ms ease-out infinite; }
@keyframes cs-theme-pulse{ 0%{ opacity:0.45; transform:scale(0.45); } 80%, 100%{ opacity:0; transform:scale(1.35); } }

/* panel: grows out of the bottom-right corner */
.cs-theme-panel{
  position:absolute; right:0; bottom:0; display:grid; gap:15px; width:min(304px, calc(100vw - 32px));
  padding:20px 20px 18px; border-radius:32px;
  border:0.5px solid color-mix(in srgb, var(--cs-ink) 24%, transparent);
  background:linear-gradient(155deg, color-mix(in srgb, var(--cs-bg) 34%, transparent), transparent 62%), color-mix(in srgb, var(--cs-bg) 58%, transparent);
  box-shadow:0 22px 70px rgba(2, 7, 19, 0.28);
  -webkit-backdrop-filter:blur(24px) saturate(1.25); backdrop-filter:blur(24px) saturate(1.25);
  opacity:0; pointer-events:none; transform:scale(0.1); transform-origin:right bottom;
  transition:opacity 180ms, transform 480ms cubic-bezier(0.2, 0.9, 0.2, 1), background-color 500ms, border-color 500ms;
}
.cs-theme-panel.is-open{ opacity:1; pointer-events:auto; transform:scale(1); }
.cs-theme-head{ display:flex; align-items:center; justify-content:space-between; gap:12px; }
.cs-theme-title{ margin:0; min-height:25px; font-weight:650; font-size:23px; line-height:1.1; letter-spacing:-0.045em; color:var(--cs-ink); }
.cs-theme-reset{ display:grid; place-items:center; width:32px; height:32px; padding:0; border:0; background:transparent; color:color-mix(in srgb, var(--cs-ink) 74%, transparent); cursor:pointer; transition:color 180ms, transform 220ms; }
.cs-theme-reset:hover{ color:var(--cs-ink); transform:rotate(-30deg); }
.cs-theme-reset:focus-visible{ outline:1px solid currentColor; outline-offset:2px; border-radius:8px; }
.cs-theme-details{ display:grid; gap:8px; }
.cs-theme-details p{ margin:0; display:flex; align-items:center; gap:8px; min-height:16px; font-weight:500; font-size:12px; line-height:1.35; color:color-mix(in srgb, var(--cs-ink) 82%, transparent); }

/* half-circle time dial */
.cs-theme-dial{ position:relative; width:min(240px, 100%); height:125px; margin:2px auto 0; border-radius:120px 120px 20px 20px; cursor:crosshair; touch-action:none; user-select:none; }
.cs-theme-dial svg{ display:block; width:100%; height:100%; overflow:visible; }
.cs-theme-track{ fill:none; stroke:color-mix(in srgb, var(--cs-ink) 12%, transparent); stroke-linecap:round; stroke-width:14; }
.cs-theme-dots{ fill:color-mix(in srgb, var(--cs-ink) 28%, transparent); }
.cs-theme-handle{
  position:absolute; width:34px; height:34px; border-radius:50%; pointer-events:none; transform:translate(-50%, -50%);
  border:0.5px solid color-mix(in srgb, var(--cs-ink) 12%, transparent);
  background:color-mix(in srgb, white 92%, var(--cs-bg));
  box-shadow:0 0 0 2px color-mix(in srgb, var(--cs-ink) 4%, transparent), 0 3px 12px rgba(2, 7, 19, 0.16);
  transition:top 90ms linear, left 90ms linear, background-color 500ms;
}
.cs-theme-dial input{ position:absolute; top:50%; left:50%; width:1px; height:1px; margin:0; opacity:0.01; }
.cs-theme-dial:focus-within{ outline:1px solid color-mix(in srgb, var(--cs-ink) 48%, transparent); outline-offset:5px; }

@media (prefers-reduced-motion: reduce){
  .cs-theme-trigger, .cs-theme-panel, .cs-theme-handle{ transition:none !important; }
  .cs-theme-pulse::after{ animation:none; }
}
`;
