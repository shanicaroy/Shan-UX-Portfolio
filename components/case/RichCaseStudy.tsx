"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Footer from "@/components/Footer";
import CaseRail from "@/components/case/CaseRail";
import { CaseBack, CaseIntro } from "@/components/case/CaseHeader";
import { CaseThemeScript, ThemeDial, caseThemeCss } from "@/components/case/CaseTheme";
import CaseComments from "@/components/case/CaseComments";
import CaseNotice from "@/components/case/CaseNotice";
import { MoreCard, ReadingDepth } from "@/components/case/ReadingDepth";
import { caseStudyCss } from "@/content/case-study-styles";
import { READ_PRE_CLASS, READ_PRE_CSS, READ_PRE_SCRIPT, isReaderBot } from "@/lib/reading";

/** Whether case studies open at the Executive summary (true) or the Full case study (false). */
const START_AT_SUMMARY = false;

/**
 * The full case-study template (first built for CLM): logo, title, subtitle and
 * meta row, the cover, the reading-depth control, sections built from content
 * blocks (paragraphs, subheadings, lists, tables, figures, diagrams, image
 * slots), "Learn more" cards, comments, footer and the theme dial. A page
 * passes its content and, optionally, the reading level of each part.
 */

// ---------------------------------------------------------------------------
// Content model
// ---------------------------------------------------------------------------

export type TableData = { head?: string[]; rows: string[][] };
// A figure is a real image (src = display webp, full = full-res original for the
// lightbox) or a pending slot (no src; pendingName names the awaited file).
export type Figure = { src?: string; full?: string; alt: string; caption?: string; pendingName?: string };
export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[]; start?: number }
  | ({ t: "table" } & TableData)
  | ({ t: "figure" } & Figure)
  | { t: "figpair"; items: [Figure, Figure] }
  | { t: "figtext"; fig: Figure; text: string }
  | { t: "ph"; n: number; name: string; desc: string }
  /** A row of figures: a number and what it counts. */
  | { t: "stats"; items: { n: string; c: string }[] }
  /** A small closing note in muted type (e.g. what was left out under NDA). */
  | { t: "note"; text: string }
  /** A video with player controls (e.g. a product walkthrough). */
  | { t: "video"; src: string; poster?: string; caption?: string };
export type Section = { id: string; label: string; heading: string; blocks: Block[] };

export type MoreSpec = { section: string; h3: string; title: string; keepHeading: boolean };
/** Reading depth: the lowest level (1 Skim to 4 Everything) at which each part appears. */
export type DepthConfig = {
  /** Subsections by heading (prefix match), per section id. Unlisted subsections: 3. */
  subLevels?: Record<string, Record<string, number>>;
  /** Whole sections shown from this level (the rest from Skim). */
  sectionMin?: Record<string, number>;
  /** Tables before any subsection, shown from this level (default 3). */
  introTable?: Record<string, number>;
  /** Subsections folded into an expandable "Learn more" card. */
  more?: MoreSpec[];
  /** Short case studies: 3 steps (Executive summary, Key decisions, Full case study). Default 4. */
  levels?: 3 | 4;
  /** Diagrams or images (by src) that show in the Executive summary; the rest start at Key decisions. */
  summaryFigures?: string[];
};
export type RichCaseStudyProps = {
  logo?: { src: string; alt: string; w?: number; h?: number; dark?: string };
  title: string;
  subtitle?: string;
  hero?: { src: string; kind: "img" | "video" };
  /** A drawn cover in place of a video or image. */
  cover?: ReactNode;
  /** NDA case studies: the confidentiality notice shown under the cover. */
  notice?: string;
  meta: { label: string; value: string; scope?: boolean }[];
  sections: Section[];
  /** Inline SVG diagrams, keyed by the figure src they stand in for. */
  diagrams?: Record<string, string>;
  depth?: DepthConfig;
};

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

// Inline marks: **bold** lead-ins, and any [square-bracketed] note shown as a
// visible to-do mark (none remain in published copy; kept as a safeguard).
function renderInline(text: string) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\[[^\]]*\]|\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    const link = /^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/.exec(p);
    if (link)
      return (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
          {link[1]}
        </a>
      );
    return /^\[[^\]]*\]$/.test(p) ? (
      <mark key={i} className="cs-todo-in" title="TODO: note to fill in">
        {p}
      </mark>
    ) : /^\*\*[^*]+\*\*$/.test(p) ? (
      <strong key={i}>{p.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{p}</span>
    );
  });
}

type Item = { kind: "block"; block: Block; min: number } | { kind: "more"; title: string; heading?: string; blocks: Block[]; min: number };
type Planned = Section & { min: number; items: Item[] };

function planSections(sections: readonly Section[], cfg: DepthConfig): Planned[] {
  const { subLevels: SUB_LEVELS = {}, sectionMin: SECTION_MIN = {}, introTable: INTRO_TABLE = {}, more: MORE = [], summaryFigures: SUMMARY_FIGS = [] } = cfg;
  return sections.map((sec) => {
    const items: Item[] = [];
    for (let i = 0; i < sec.blocks.length; i++) {
      const b = sec.blocks[i];
      const m = b.t === "h3" ? MORE.find((x) => x.section === sec.id && b.text.trim().startsWith(x.h3)) : undefined;
      if (m && b.t === "h3") {
        const inner: Block[] = [];
        let j = i + 1;
        while (j < sec.blocks.length && sec.blocks[j].t !== "h3") inner.push(sec.blocks[j++]);
        items.push({ kind: "more", title: m.title, heading: m.keepHeading ? b.text : undefined, blocks: inner, min: 3 });
        i = j - 1;
        continue;
      }
      items.push({ kind: "block", block: b, min: 1 });
    }
    const map = SUB_LEVELS[sec.id] || {};
    let L: number | null = null;
    let firstIntro = true;
    let firstInSub = false;
    for (const it of items) {
      if (it.kind === "more") continue;
      const b = it.block;
      if (b.t === "h3") {
        const k = Object.keys(map).find((key) => b.text.trim().startsWith(key));
        L = k ? map[k] : 3;
        firstInSub = true;
        it.min = L;
        continue;
      }
      const body = b.t === "p" || b.t === "figtext";
      const list = b.t === "ul" || b.t === "ol" || b.t === "stats" || b.t === "note";
      const table = b.t === "table";
      if (L === null) {
        it.min = body ? (firstIntro ? 1 : 3) : list ? 1 : table ? INTRO_TABLE[sec.id] ?? 3 : 2;
        if (body) firstIntro = false;
      } else {
        it.min = body ? (firstInSub ? L : Math.min(4, L + 1)) : list ? L : table ? Math.max(L, 3) : L;
        if (body) firstInSub = false;
      }
      const fig = b.t === "figure" || b.t === "video" ? [b.src] : b.t === "figpair" ? b.items.map((x) => x.src) : [];
      if (fig.some((src) => src && SUMMARY_FIGS.includes(src))) it.min = 1;
    }
    return { ...sec, min: SECTION_MIN[sec.id] ?? 1, items };
  });
}

// Reading time per level: 230 words a minute, plus 10 seconds per visual.
const countWords = (t: string) => (t.replace(/\*\*/g, "").trim().match(/\S+/g) || []).length;
const figWords = (f: Figure) => countWords(f.caption ?? f.alt ?? "");
function blockWords(b: Block): number {
  switch (b.t) {
    case "p":
    case "h3":
      return countWords(b.text);
    case "ul":
    case "ol":
      return b.items.reduce((n, x) => n + countWords(x), 0);
    case "table":
      return [...(b.head || []), ...b.rows.flat()].reduce((n, x) => n + countWords(x), 0);
    case "figure":
      return figWords(b);
    case "figpair":
      return figWords(b.items[0]) + figWords(b.items[1]);
    case "figtext":
      return figWords(b.fig) + countWords(b.text);
    case "ph":
      return countWords(`${b.desc} ${b.name}`) + 2;
    case "stats":
      return b.items.reduce((n, x) => n + countWords(`${x.n} ${x.c}`), 0);
    case "note":
      return countWords(b.text);
    case "video":
      return countWords(b.caption || "");
    default:
      return 0;
  }
}
const blockVisuals = (b: Block) =>
  b.t === "figure" || b.t === "video" ? (b.src ? 1 : 0) : b.t === "figpair" ? b.items.filter((f) => f.src).length : b.t === "figtext" ? (b.fig.src ? 1 : 0) : 0;
function readingTimes(plan: Planned[]) {
  const more = plan.reduce(
    (n, s) => n + s.items.reduce((m, it) => (it.kind === "more" ? m + it.blocks.reduce((k, b) => k + blockWords(b), 0) + (it.heading ? countWords(it.heading) : 0) : m), 0),
    0
  );
  return [1, 2, 3, 4].map((lvl) => {
    let w = 0;
    let vis = 0;
    for (const s of plan) {
      if (s.min <= lvl) w += countWords(s.heading);
      for (const it of s.items) {
        if (it.kind !== "block" || Math.max(it.min, s.min) > lvl) continue;
        w += blockWords(it.block);
        vis += blockVisuals(it.block);
      }
    }
    if (lvl === 4) w += more;
    const min = Math.max(1, Math.ceil(w / 230 + (vis * 10) / 60));
    return `${min} min read`;
  });
}


type Ex = { min: number; hidden: boolean; reveal: boolean };

function Table({ head, rows, x }: TableData & { x?: Ex }) {
  return (
    <div className={`cs-tablewrap${x?.reveal ? " cs-reveal" : ""}`} hidden={x?.hidden} data-reading-min={x?.min}>
      <table className="cs-table">
        {head ? (
          <thead>
            <tr>
              {head.map((h, i) => (
                <th key={i}>{renderInline(h)}</th>
              ))}
            </tr>
          </thead>
        ) : null}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{renderInline(c)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Placeholder({ n, name, desc, x }: { n: number; name: string; desc: string; x?: Ex }) {
  const num = String(n).padStart(2, "0");
  return (
    <figure
      className={`cs-ph${x?.reveal ? " cs-reveal" : ""}`}
      hidden={x?.hidden}
      data-reading-min={x?.min}
      data-img={name}
      aria-label={`Image placeholder ${num}: ${desc}`}
    >
      <div className="cs-ph-num">Image {num}</div>
      <div className="cs-ph-desc">{desc}</div>
      <div className="cs-ph-name">{name}</div>
    </figure>
  );
}

export default function RichCaseStudy({ logo, title, subtitle, hero, cover, notice, meta, sections, diagrams = {}, depth = {} }: RichCaseStudyProps) {
  const PLAN = useMemo(() => planSections(sections, depth), [sections, depth]);
  const TIMES = useMemo(() => readingTimes(PLAN), [PLAN]);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  // The server sends the full case study (level 4) so crawlers and AI screeners
  // read every word; people start at the Executive summary (level 1), applied
  // before the first paint (see lib/reading.ts).
  const [level, setLevel] = useState(4);
  const [ready, setReady] = useState(false);
  const prevLevel = useRef(4);
  // 13 Dec 2026: every case study opens at the Full case study for everyone.
  // To open people at the Executive summary again, set START_AT_SUMMARY to true.
  useLayoutEffect(() => {
    if (START_AT_SUMMARY && !isReaderBot()) {
      prevLevel.current = 1;
      setLevel(1);
    }
    setReady(true);
    document.documentElement.classList.remove(READ_PRE_CLASS);
  }, []);
  const changeLevel = (l: number) => {
    prevLevel.current = level;
    setLevel(l);
  };
  const railSections = useMemo(() => PLAN.map((s) => ({ id: s.id, label: s.label, hidden: s.min > level, min: s.min })), [PLAN, level]);
  // A part shown because the level just went up eases in.
  const ex = (min: number): Ex => ({ min, hidden: min > level, reveal: min > prevLevel.current && min <= level });

  const close = useCallback(() => setLightbox(null), []);
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [lightbox, close]);

  // A figure: a real image (clickable, opens the full-res original in the
  // lightbox) or a pending slot. A div (not a <button>) so it never sizes to the
  // image's intrinsic width. Below-hero images lazy-load. No radius, no shadow.
  const renderFigure = (fig: Figure, key: string | number, x?: Ex) => {
    const lv = x ? { hidden: x.hidden, "data-reading-min": x.min } : {};
    const rv = x?.reveal ? " cs-reveal" : "";
    const diagram = fig.src ? Object.keys(diagrams).find((k) => fig.src!.includes(k)) : undefined;
    if (diagram) {
      return (
        <figure key={key} className={`cs-fig${rv}`} {...lv}>
          <div className="cs-dg" dangerouslySetInnerHTML={{ __html: diagrams[diagram] }} />
          <figcaption>{fig.caption ?? fig.alt}</figcaption>
        </figure>
      );
    }
    if (!fig.src) {
      return (
        <figure key={key} className={`cs-fig cs-fig-pending${rv}`} {...lv} aria-label={`Screen pending: ${fig.alt}`}>
          <div className="cs-fig-pending-box">
            <div className="cs-fig-pending-tag">Screen pending</div>
            <div className="cs-fig-pending-name">{fig.pendingName}</div>
          </div>
          {fig.caption ? <figcaption>{fig.caption}</figcaption> : null}
        </figure>
      );
    }
    const full = fig.full ?? fig.src;
    const open = () => setLightbox({ src: full, alt: fig.alt });
    return (
      <figure key={key} className={`cs-fig${rv}`} {...lv}>
        <div
          className="cs-fig-btn"
          role="button"
          tabIndex={0}
          onClick={open}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              open();
            }
          }}
          aria-label={`Open full size: ${fig.alt}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fig.src} alt={fig.alt} loading="lazy" decoding="async" />
          <span className="cs-fig-zoom" aria-hidden>
            Click to enlarge
          </span>
        </div>
        <figcaption>{fig.caption ?? fig.alt}</figcaption>
      </figure>
    );
  };

  const renderBlock = (b: Block, key: number, x?: Ex) => {
    const lv = x ? { hidden: x.hidden, "data-reading-min": x.min } : {};
    const rv = x?.reveal ? " cs-reveal" : "";
    switch (b.t) {
      case "p":
        return (
          <div key={key} className={`cs-body${rv}`} {...lv}>
            <p>{renderInline(b.text)}</p>
          </div>
        );
      case "h3":
        return (
          <h3 key={key} className={`cs-h3${rv}`} {...lv}>
            {b.text}
          </h3>
        );
      case "ul":
        return (
          <ul key={key} className={`cs-ul${rv}`} {...lv}>
            {b.items.map((it, i) => (
              <li key={i}>{renderInline(it)}</li>
            ))}
          </ul>
        );
      case "ol":
        return (
          <ol key={key} className={`cs-ol${rv}`} start={b.start} {...lv}>
            {b.items.map((it, i) => (
              <li key={i}>{renderInline(it)}</li>
            ))}
          </ol>
        );
      case "table":
        return <Table key={key} head={b.head} rows={b.rows} x={x} />;
      case "ph":
        return <Placeholder key={key} n={b.n} name={b.name} desc={b.desc} x={x} />;
      case "stats":
        return (
          <div key={key} className={`cs-stats cs-stats-in${rv}`} {...lv}>
            {b.items.map((st) => (
              <div key={st.n + st.c}>
                <div className="cs-stat-n">{st.n}</div>
                <div className="cs-stat-c">{st.c}</div>
              </div>
            ))}
          </div>
        );
      case "video":
        return (
          <figure key={key} className={`cs-fig${rv}`} {...lv}>
            <video className="cs-video" src={b.src} poster={b.poster} controls playsInline preload="metadata" />
            {b.caption ? <figcaption>{b.caption}</figcaption> : null}
          </figure>
        );
      case "note":
        return (
          <p key={key} className={`cs-endnote${rv}`} {...lv}>
            {renderInline(b.text)}
          </p>
        );
      case "figure":
        return renderFigure(b, key, x);
      case "figpair":
        return (
          <div key={key} className={`cs-pair${rv}`} {...lv}>
            {renderFigure(b.items[0], 0)}
            {renderFigure(b.items[1], 1)}
          </div>
        );
      case "figtext":
        return (
          <div key={key} className={`cs-halftext${rv}`} {...lv}>
            {renderFigure(b.fig, "fig")}
            <div className="cs-halftext-body">
              <p>{renderInline(b.text)}</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: caseStudyCss }} />
      <style dangerouslySetInnerHTML={{ __html: caseThemeCss }} />
      <style dangerouslySetInnerHTML={{ __html: READ_PRE_CSS }} />
      <CaseThemeScript />
      {START_AT_SUMMARY ? <script dangerouslySetInnerHTML={{ __html: READ_PRE_SCRIPT }} /> : null}
      <main className="cs" id="main">
        <div className="cs-page">
          <CaseBack />

          <CaseRail sections={railSections} />

          <div className="cs-content">
            <CaseIntro logo={logo} title={title} subtitle={subtitle} meta={meta} />

            {/* Cover: a video, an image, or a drawn cover passed in by the page */}
            {cover ? (
              cover
            ) : hero?.kind === "video" ? (
              <video className="cs-hero" src={hero.src} poster={hero.src.startsWith("/projects/") ? hero.src.replace(/\.mp4$/, ".poster.webp") : undefined} autoPlay muted loop playsInline aria-hidden />
            ) : hero ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="cs-hero" src={hero.src} alt="" />
            ) : null}

            {notice ? <CaseNotice text={notice} /> : null}

            <ReadingDepth level={ready || !START_AT_SUMMARY ? level : 1} onChange={changeLevel} times={TIMES} steps={depth.levels === 3 ? [1, 2, 4] : [1, 2, 3, 4]} />

            <div className="cs-sections">
              {PLAN.map((s) => (
                <section
                  key={s.id}
                  id={s.id}
                  className={`cs-section${s.min > prevLevel.current && s.min <= level ? " cs-reveal" : ""}`}
                  hidden={s.min > level}
                  data-reading-min={s.min}
                >
                  <h2 className="cs-h2">{s.heading}</h2>
                  {s.items.map((it, i) =>
                    it.kind === "more" ? (
                      <MoreCard key={i} title={it.title} {...ex(it.min)}>
                        {it.heading ? <h3 className="cs-h3">{it.heading}</h3> : null}
                        {it.blocks.map((b, j) => renderBlock(b, j))}
                      </MoreCard>
                    ) : (
                      renderBlock(it.block, i, ex(it.min))
                    )
                  )}
                </section>
              ))}
            </div>
            <CaseComments />
          </div>
        </div>

        <div className="cs-footerwrap">
          <Footer />
        </div>
        <ThemeDial />
      </main>

      {lightbox ? (
        <div className="cs-lightbox" role="dialog" aria-modal="true" aria-label={lightbox.alt} onClick={close}>
          <button type="button" className="cs-lightbox-close" onClick={close} aria-label="Close">
            &times;
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lightbox.src} alt={lightbox.alt} onClick={(e) => e.stopPropagation()} />
        </div>
      ) : null}
    </>
  );
}
