import type { ReactNode } from "react";
import type { HomeCard } from "@/components/home/home-data";

/**
 * A project card's cover: the Shan 2.0 orb, an image, or a looping video that
 * loads near the viewport (HomeWork starts and stops it). Anything passed as
 * children sits over the cover (the password panel on locked projects).
 */
export default function HomeCover({ card, children }: { card: HomeCard; children?: ReactNode }) {
  if (card.shan) {
    return (
      <div className="h-cover" role="img" aria-label="Shan 2.0 cover: a glowing yellow orb with two white eyes">
        <div className="shan-stage" aria-hidden>
          <span className="shan-orb">
            <i />
            <i />
          </span>
          <span className="shan-word">
            <b>Shan 2.0</b>
            <span>An AI agent that answers on my behalf</span>
          </span>
        </div>
        {children}
      </div>
    );
  }
  if (card.image) {
    return (
      <div className="h-cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/covers/${card.image}`} alt={`${card.title}, case study cover`} loading="lazy" decoding="async" />
        {children}
      </div>
    );
  }
  return (
    <div className="h-cover">
      <video
        muted
        loop
        playsInline
        preload="none"
        poster={`/covers/${card.video}.jpg`}
        data-src={`/covers/${card.video}.mp4`}
        aria-label={`${card.title}, case study cover`}
      />
      {children}
    </div>
  );
}
