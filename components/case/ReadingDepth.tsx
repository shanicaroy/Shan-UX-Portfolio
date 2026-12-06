"use client";

import { useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  BookOpen01Icon,
  Idea01Icon,
  LeftToRightListBulletIcon,
  Note01Icon,
  TextAlignLeftIcon,
} from "@hugeicons/core-free-icons";

/**
 * "How much do you want to read?" A slider that hides the parts of a case study
 * tagged above the chosen level. Long case studies get four steps (Executive
 * summary, Key decisions, How I worked it out, Full case study); short ones
 * get three (no "How I worked it out"). It opens at the Executive summary. The
 * page owns the level (1 to 4); this is only the control.
 */

const STATES: Record<number, { label: string; icon: typeof TextAlignLeftIcon }> = {
  1: { label: "Executive summary", icon: TextAlignLeftIcon },
  2: { label: "Key decisions", icon: LeftToRightListBulletIcon },
  3: { label: "How I worked it out", icon: Note01Icon },
  4: { label: "Full case study", icon: Book02Icon },
};

export function ReadingDepth({
  level,
  onChange,
  times,
  steps = [1, 2, 3, 4],
}: {
  level: number;
  onChange: (l: number) => void;
  /** reading time per level, 1 to 4 */
  times: string[];
  /** the levels the slider stops at, in order */
  steps?: number[];
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const n = steps.length;
  const pos = Math.max(0, steps.indexOf(level)) + 1;
  const st = STATES[level];

  const fromPointer = (e: PointerEvent<HTMLInputElement>) => {
    const r = sliderRef.current!.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
    const p = Math.min(n, Math.max(1, Math.ceil((x / r.width) * n)));
    if (steps[p - 1] !== level) onChange(steps[p - 1]);
  };

  return (
    <section className="cs-read" aria-label="Reading depth">
      <p className="cs-read-eyebrow">
        <HugeiconsIcon icon={BookOpen01Icon} size={13} strokeWidth={1.5} aria-hidden />
        <span>Reading depth</span>
      </p>
      <div className="cs-read-top">
        <div>
          <h2 className="cs-read-title">How much do you want to read?</h2>
          <p className="cs-read-response">
            <span>{st.label}</span>
            <span className="cs-read-time">{times[level - 1]}</span>
          </p>
        </div>
        <div
          ref={sliderRef}
          className={`cs-read-slider${dragging ? " is-dragging" : ""}`}
          style={{ ["--read-progress" as string]: `${(pos / n) * 100}%`, ["--read-steps" as string]: n }}
        >
          <span className="cs-read-selection" aria-hidden>
            <span className="cs-read-handle" />
          </span>
          <div className="cs-read-icons" aria-hidden>
            {steps.map((l, i) => (
              <span key={l} className={i < pos ? "is-included" : ""}>
                <HugeiconsIcon icon={STATES[l].icon} size={23} strokeWidth={1.5} />
              </span>
            ))}
          </div>
          <label className="cs-sr" htmlFor="cs-read-range">
            Reading depth, from the executive summary to the full case study
          </label>
          <input
            id="cs-read-range"
            type="range"
            min={1}
            max={n}
            step={1}
            value={pos}
            aria-valuetext={`${st.label}, ${times[level - 1]}`}
            onChange={(e) => onChange(steps[Number(e.target.value) - 1])}
            onPointerDown={(e) => {
              setDragging(true);
              e.currentTarget.setPointerCapture?.(e.pointerId);
              fromPointer(e);
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture?.(e.pointerId)) fromPointer(e);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onBlur={() => setDragging(false)}
          />
        </div>
      </div>
    </section>
  );
}

/** A "Learn more" card: extra detail that expands in place. */
export function MoreCard({
  title,
  hidden,
  reveal,
  children,
}: {
  title: string;
  hidden?: boolean;
  reveal?: boolean;
  min?: number;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`cs-more${open ? " is-open" : ""}${reveal ? " cs-reveal" : ""}`} hidden={hidden} data-reading-min={3}>
      <button type="button" className="cs-more-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="cs-more-title">
          <HugeiconsIcon icon={Idea01Icon} size={16} strokeWidth={1.5} aria-hidden />
          <span>{title}</span>
        </span>
        <span className="cs-more-toggle" aria-hidden />
      </button>
      <div className="cs-more-panel" id={id} inert={!open}>
        <div className="cs-more-inner">{children}</div>
      </div>
    </div>
  );
}
