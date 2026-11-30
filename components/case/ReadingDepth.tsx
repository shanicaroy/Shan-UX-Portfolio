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
 * "How much do you want to read?" A four-step slider (Skim, Highlights,
 * Detail, Everything) that hides the parts of a case study tagged above the
 * chosen level. The page owns the level; this is only the control.
 */

const STATES = [
  { label: "Skim", response: "Just the headlines" },
  { label: "Highlights", response: "The key decisions" },
  { label: "Detail", response: "How I worked it out" },
  { label: "Everything", response: "The full case study" },
];
const ICONS = [TextAlignLeftIcon, LeftToRightListBulletIcon, Note01Icon, Book02Icon];

export function ReadingDepth({ level, onChange, times }: { level: number; onChange: (l: number) => void; times: string[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const st = STATES[level - 1];

  const fromPointer = (e: PointerEvent<HTMLInputElement>) => {
    const r = sliderRef.current!.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
    const l = Math.min(4, Math.max(1, Math.ceil((x / r.width) * 4)));
    if (l !== level) onChange(l);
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
            <span>{st.response}</span>
            <span className="cs-read-time">{times[level - 1]}</span>
          </p>
        </div>
        <div
          ref={sliderRef}
          className={`cs-read-slider${dragging ? " is-dragging" : ""}`}
          style={{ ["--read-progress" as string]: `${level * 25}%` }}
        >
          <span className="cs-read-selection" aria-hidden>
            <span className="cs-read-handle" />
          </span>
          <div className="cs-read-icons" aria-hidden>
            {ICONS.map((icon, i) => (
              <span key={i} className={i < level ? "is-included" : ""}>
                <HugeiconsIcon icon={icon} size={23} strokeWidth={1.5} />
              </span>
            ))}
          </div>
          <label className="cs-sr" htmlFor="cs-read-range">
            Reading depth, from skim to everything
          </label>
          <input
            id="cs-read-range"
            type="range"
            min={1}
            max={4}
            step={1}
            value={level}
            aria-valuetext={`${st.label}, ${times[level - 1]}`}
            onChange={(e) => onChange(Number(e.target.value))}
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
