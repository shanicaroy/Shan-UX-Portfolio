"use client";

import { useState } from "react";
import { ARTICLES, TOPICS, type Topic } from "@/content/writing-page";

/** The small arrow that says "opens on another site". */
function OutIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable="false">
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

/**
 * Writing: the articles as one list, filtered by topic. Every row opens the
 * article where it is published (Medium or LinkedIn) in a new tab.
 */
export default function WritingIndex() {
  const [topic, setTopic] = useState<Topic | "All">("All");
  const shown = ARTICLES.filter((a) => topic === "All" || a.topic === topic);
  const used = TOPICS.filter((t) => ARTICLES.some((a) => a.topic === t));
  return (
    <>
      <div className="wr-filter" role="group" aria-label="Filter articles by topic" data-reveal>
        {(["All", ...used] as const).map((t) => (
          <button key={t} type="button" className="wr-chip" aria-pressed={topic === t} onClick={() => setTopic(t)}>
            {t}
            <span className="wr-count">{t === "All" ? ARTICLES.length : ARTICLES.filter((a) => a.topic === t).length}</span>
          </button>
        ))}
      </div>
      <ol className="wr-list" aria-live="polite">
        {shown.map((a) => (
          <li key={a.title} data-reveal>
            <a className="wr-row" href={a.href} target="_blank" rel="noopener noreferrer">
              <span className="wr-main">
                <span className="wr-title">{a.title}</span>
                <span className="wr-topic">{a.topic}</span>
              </span>
              <span className="wr-year">{a.year ?? ""}</span>
              <span className="wr-src">
                {a.source}
                <OutIcon />
              </span>
              <span className="cs-sr"> (opens {a.source} in a new tab)</span>
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}
