"use client";

import { useEffect, useRef } from "react";

/**
 * The colour band above the photo: it paints only where the pointer moves (or
 * a finger drags on tablets), holds for a few seconds, then fades. Each theme
 * has its own gradient: Light keeps the original, Warm is Golden hour and Dark
 * is Moonlight, a faint silver haze drawn at lower strength so it glows
 * softly. The band is not shown on phones (below 600px).
 */
type Palette = { stops: [number, number[]][]; core: number; mid: number };
const PALETTES: Record<"light" | "warm" | "dark", Palette> = {
  light: { stops: [[0, [206, 223, 254]], [0.4856, [238, 211, 255]], [1, [255, 198, 198]]], core: 0.85, mid: 0.42 },
  warm: { stops: [[0, [255, 214, 168]], [0.5, [255, 192, 162]], [1, [244, 178, 190]]], core: 0.85, mid: 0.42 },
  dark: { stops: [[0, [92, 104, 130]], [0.5, [122, 130, 150]], [1, [156, 162, 178]]], core: 0.34, mid: 0.14 },
};
const themeKey = (): keyof typeof PALETTES => {
  const t = document.documentElement.getAttribute("data-cs-theme");
  return t === "warm" || t === "dark" ? t : "light";
};
const sampleOf = (stops: Palette["stops"], t: number) => {
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < stops.length; i++) {
    if (t <= stops[i][0]) {
      const a = stops[i - 1];
      const b = stops[i];
      const f = (t - a[0]) / (b[0] - a[0]);
      return [0, 1, 2].map((k) => a[1][k] + (b[1][k] - a[1][k]) * f);
    }
  }
  return stops[stops.length - 1][1];
};

export default function HomeBand() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const MAX = 2600;
    const HOLD = 4500;
    const FADE = 3200;
    const NS = 28;
    let W = 1;
    let H = 1;
    let R = 40;
    let key = "";
    let sprites: HTMLCanvasElement[] = [];
    let dabs: { x: number; y: number; s: number; t: number }[] = [];
    let last: { x: number; y: number } | null = null;
    let raf = 0;

    const build = () => {
      const k = themeKey();
      const P = PALETTES[k];
      key = k;
      sprites = [];
      for (let s = 0; s < NS; s++) {
        const c = sampleOf(P.stops, s / (NS - 1));
        const cv = document.createElement("canvas");
        cv.width = cv.height = R * 2;
        const sc = cv.getContext("2d")!;
        const g = sc.createRadialGradient(R, R, 0, R, R, R);
        const rgb = c.map(Math.round).join(",");
        g.addColorStop(0, `rgba(${rgb},${P.core})`);
        g.addColorStop(0.55, `rgba(${rgb},${P.mid})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        sc.fillStyle = g;
        sc.fillRect(0, 0, R * 2, R * 2);
        sprites.push(cv);
      }
    };
    const configure = () => {
      W = Math.max(1, canvas.clientWidth);
      H = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = W < 700 ? 30 : 40;
      build();
      dabs = [];
      last = null;
    };
    const add = (x: number, y: number) => {
      dabs.push({ x, y, s: Math.min(NS - 1, Math.max(0, Math.round((x / W) * (NS - 1)))), t: performance.now() });
      if (dabs.length > MAX) dabs.shift();
    };
    const paint = (x: number, y: number) => {
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const n = Math.max(1, Math.floor(Math.hypot(dx, dy) / 9));
        for (let i = 0; i < n; i++) add(last.x + (dx * i) / n, last.y + (dy * i) / n);
      } else add(x, y);
      last = { x, y };
    };
    const local = (cx: number, cy: number): [number, number] | null => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) {
        last = null;
        return null;
      }
      return [(cx - r.left) * (W / r.width), (cy - r.top) * (H / r.height)];
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const p = local(e.clientX, e.clientY);
      if (p) paint(p[0], p[1]);
    };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const p = local(t.clientX, t.clientY);
      if (p) {
        paint(p[0], p[1]);
        e.preventDefault();
      }
    };
    const onTouchEnd = () => {
      last = null;
    };
    const render = () => {
      if (themeKey() !== key) build(); // the theme changed: paint in its gradient
      const now = performance.now();
      ctx.clearRect(0, 0, W, H);
      let w = 0;
      for (let i = 0; i < dabs.length; i++) {
        const d = dabs[i];
        const age = now - d.t;
        let a: number;
        if (age < HOLD) a = 1;
        else if (age < HOLD + FADE) a = 1 - (age - HOLD) / FADE;
        else continue;
        dabs[w++] = d;
        ctx.globalAlpha = a;
        ctx.drawImage(sprites[d.s], d.x - R, d.y - R);
      }
      dabs.length = w;
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(render);
    };

    configure();
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("touchmove", onTouch, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);
    window.addEventListener("resize", configure);
    if (!reduce) raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("touchmove", onTouch);
      canvas.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", configure);
    };
  }, []);

  return (
    <div className="h-band" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
