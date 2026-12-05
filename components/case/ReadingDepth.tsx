"use client";

import { useId, useState, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { BookOpen01Icon, Idea01Icon } from "@hugeicons/core-free-icons";

/**
 * "How much do you want to read?" Four labelled choices, each with its reading
 * time, that hide the parts of a case study tagged above the chosen level. The
 * page opens at the Executive summary (6 Dec 2026). The page owns the level;
 * this is only the control. Native radio buttons, so arrow keys move between
 * the choices.
 */

const STATES = [
  { label: "Executive summary", response: "The headline of every section, in a few minutes." },
  { label: "Key decisions", response: "Adds the diagrams and the decisions behind them." },
  { label: "How I worked", response: "Adds how I worked it out, step by step." },
  { label: "Full case study", response: "Everything, including the extra notes." },
];

export function ReadingDepth({ level, onChange, times }: { level: number; onChange: (l: number) => void; times: string[] }) {
  const id = useId();
  return (
    <section className="cs-read" aria-labelledby={`${id}-t`}>
      <p className="cs-read-eyebrow">
        <HugeiconsIcon icon={BookOpen01Icon} size={13} strokeWidth={1.5} aria-hidden />
        <span>Reading depth</span>
      </p>
      <h2 className="cs-read-title" id={`${id}-t`}>
        How much do you want to read?
      </h2>
      <fieldset className="cs-read-opts">
        <legend className="cs-sr">Reading depth</legend>
        {STATES.map((st, i) => {
          const l = i + 1;
          const on = level === l;
          return (
            <label key={st.label} className={`cs-read-opt${on ? " is-on" : ""}`}>
              <input type="radio" name={`${id}-depth`} value={l} checked={on} onChange={() => onChange(l)} />
              <span className="cs-read-opt-label">{st.label}</span>
              <span className="cs-read-opt-time">{times[i]}</span>
            </label>
          );
        })}
      </fieldset>
      <p className="cs-read-response" aria-live="polite">
        {STATES[level - 1].response}
      </p>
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
