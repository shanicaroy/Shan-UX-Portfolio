import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { File01Icon } from "@hugeicons/core-free-icons";
import { DubaiClock } from "@/components/case/CaseTheme";
import { RESUME } from "@/components/home/home-data";

/**
 * The top bar of the home and About pages: the live Dubai time on the left
 * (it opens the theme dial) and the site links on the right. Work is the home
 * page itself ("/"), About is "/about", Writing is "/writing"; no link carries a #fragment.
 */
export default function SiteTop({ current }: { current: "work" | "about" | "writing" }) {
  return (
    <header className="cs-breadcrumb">
      <DubaiClock />
      <nav className="h-nav" aria-label="Site">
        <Link href="/" aria-current={current === "work" ? "page" : undefined}>
          Work
        </Link>
        <Link href="/about" aria-current={current === "about" ? "page" : undefined}>
          About
        </Link>
        <Link href="/writing" aria-current={current === "writing" ? "page" : undefined}>
          Writing
        </Link>
        <a href={RESUME} target="_blank" rel="noopener noreferrer">
          Resume
          <span className="h-nav-ic">
            <HugeiconsIcon icon={File01Icon} size={14} strokeWidth={1.5} aria-hidden />
          </span>
          <span className="cs-sr"> (opens in a new tab)</span>
        </a>
      </nav>
    </header>
  );
}
