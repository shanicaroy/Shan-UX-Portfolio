/* eslint-disable @next/next/no-img-element */
import { SCRIBBLES, SCRIBBLES_INTRO, type Scribble } from "@/content/writing-page";

/**
 * Scribbles (Dec 2026, the drifting strip): photographs with some form of
 * writing on them, each cropped to its own shape (tall, long, square or wide),
 * in one row of mixed heights on a shared baseline that drifts slowly to the
 * left and stops when you point at it.
 */

function Shot({ s, hidden, reveal = true }: { s: Scribble; hidden?: boolean; reveal?: boolean }) {
  return (
    <figure className={`sc-item is-${s.shape}`} aria-hidden={hidden || undefined} data-reveal={reveal && !hidden ? "" : undefined}>
      <span className="sc-img">
        <img src={s.src} alt={hidden ? "" : s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
      </span>
      <figcaption className="sc-cap">
        <span className="sc-meta">{s.meta}</span>
        <span className="sc-title">{s.caption}</span>
      </figcaption>
    </figure>
  );
}

export default function Scribbles() {
  return (
    <section className="cs-section wr-sec sc" aria-labelledby="sc-h">
      <h2 className="cs-h2" id="sc-h">
        {SCRIBBLES_INTRO.title}
      </h2>
      <p className="sc-lead" data-reveal>
        {SCRIBBLES_INTRO.lead}
      </p>
      <div className="sc-strip" data-reveal>
        <div className="sc-track">
          {SCRIBBLES.map((s) => (
            <Shot key={s.src} s={s} reveal={false} />
          ))}
          {/* the same row again, so the drift loops without a gap */}
          {SCRIBBLES.map((s) => (
            <Shot key={s.src + "-2"} s={s} hidden />
          ))}
        </div>
      </div>
    </section>
  );
}
