"use client";

import "@fontsource-variable/inter/opsz.css";
import Link from "next/link";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  AccessibilityIcon,
  ArrowMoveDownLeftIcon,
  BrowserIcon,
  Briefcase01Icon,
  Calendar03Icon,
  ComputerIcon,
  DashboardSquare01Icon,
  LaptopIcon,
  Layers01Icon,
  SourceCodeIcon,
  UserGroupIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { DubaiClock } from "@/components/case/CaseTheme";
import HeadingChips from "@/components/case/HeadingChips";

/**
 * Shared case-study header, used by every page on the template.
 *
 * CaseBack: the sticky top bar: the back link (Hugeicons arrow + "Work") on the
 * left and the live Dubai time on the right (it opens the theme dial).
 * CaseIntro: logo, title, subtitle, then the project details as icon + value
 * pairs in one row that wraps at the column's edge, with even gaps (no
 * divider after it). The cover sits 96px below, on the page itself. Each
 * detail's label is kept for screen readers and as a tooltip.
 */

export type CaseMetaItem = { label: string; value: string; scope?: boolean };

const META_ICONS: Record<string, IconSvgElement> = {
  Role: UserIcon,
  Timeline: Calendar03Icon,
  Product: LaptopIcon,
  Platform: LaptopIcon,
  Type: ComputerIcon,
  System: DashboardSquare01Icon,
  Scope: Layers01Icon,
  Team: UserGroupIcon,
  Surfaces: BrowserIcon,
  Source: SourceCodeIcon,
  Accessibility: AccessibilityIcon,
};

export function CaseBack() {
  return (
    <nav className="cs-breadcrumb" aria-label="Back to work">
      <Link href="/" className="cs-bc-link">
        <HugeiconsIcon icon={ArrowMoveDownLeftIcon} size={15} strokeWidth={1.5} className="cs-bc-icon" aria-hidden />
        Work
      </Link>
      <DubaiClock />
      <HeadingChips />
    </nav>
  );
}

function MetaRow({ items }: { items: readonly CaseMetaItem[] }) {
  if (items.length === 0) return null;
  return (
    <dl className="cs-meta">
      {items.map((m) => (
        <div key={m.label} className="cs-meta-item" title={m.label}>
          <dt>
            <span className="cs-sr">{m.label}</span>
            <HugeiconsIcon icon={META_ICONS[m.label] ?? Briefcase01Icon} size={16} strokeWidth={1.5} className="cs-meta-icon" aria-hidden />
          </dt>
          <dd>{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseIntro({
  logo,
  title,
  subtitle,
  meta,
}: {
  logo?: { src: string; alt: string; w?: number; h?: number; dark?: string };
  title: string;
  subtitle?: string;
  meta: readonly CaseMetaItem[];
}) {
  // A wide wordmark (e.g. VMware) renders shorter than a square mark.
  const isWordmark = logo?.w && logo?.h ? logo.w / logo.h > 2 : false;
  const cls = `cs-logo${isWordmark ? " is-wordmark" : ""}`;
  return (
    <>
      {/* the exact logo, with no tile; a logo with dark lettering has a light-lettered version for the Dark theme */}
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={logo.dark ? `${cls} cs-logo-day` : cls} src={logo.src} alt={logo.alt} width={logo.w ?? 40} height={logo.h ?? 40} />
      ) : null}
      {logo?.dark ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={`${cls} cs-logo-night`} src={logo.dark} alt={logo.alt} width={logo.w ?? 40} height={logo.h ?? 40} />
      ) : null}
      <h1 className="cs-h1">{title}</h1>
      {subtitle ? <p className="cs-subtitle">{subtitle}</p> : null}
      <MetaRow items={meta} />
    </>
  );
}
