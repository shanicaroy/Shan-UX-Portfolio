"use client";

import "@fontsource-variable/inter/opsz.css";
import Link from "next/link";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  ArrowMoveDownLeftIcon,
  Briefcase01Icon,
  Calendar03Icon,
  ComputerIcon,
  DashboardSquare01Icon,
  LaptopIcon,
  Layers01Icon,
  UserGroupIcon,
  UserIcon,
} from "@hugeicons/core-free-icons";

/**
 * Shared case-study header, used by every page on the template.
 *
 * CaseBack: the sticky back link (Hugeicons arrow + "Work") above both columns.
 * CaseIntro: logo, title, subtitle, then the project details as icon + value
 * rows, then a divider. The cover sits below it, on the page itself.
 * Short details (Role, Timeline, Product...) share the first row; long ones
 * flagged `scope` (Scope, Team) share the second. Each detail's label is kept
 * for screen readers and as a tooltip.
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
};

export function CaseBack() {
  return (
    <nav className="cs-breadcrumb" aria-label="Back to work">
      <Link href="/#work" className="cs-bc-link">
        <HugeiconsIcon icon={ArrowMoveDownLeftIcon} size={15} strokeWidth={1.5} className="cs-bc-icon" aria-hidden />
        Work
      </Link>
    </nav>
  );
}

function MetaRow({ items }: { items: readonly CaseMetaItem[] }) {
  if (items.length === 0) return null;
  return (
    <dl className="cs-meta">
      {items.map((m) => (
        <div key={m.label} className={`cs-meta-item${m.scope ? " scope" : ""}`} title={m.label}>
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
  logo?: { src: string; alt: string; w?: number; h?: number };
  title: string;
  subtitle?: string;
  meta: readonly CaseMetaItem[];
}) {
  // A wide wordmark (e.g. VMware) renders shorter than a square mark.
  const isWordmark = logo?.w && logo?.h ? logo.w / logo.h > 2 : false;
  return (
    <>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className={`cs-logo${isWordmark ? " is-wordmark" : ""}`}
          src={logo.src}
          alt={logo.alt}
          width={logo.w ?? 40}
          height={logo.h ?? 40}
        />
      ) : null}
      <h1 className="cs-h1">{title}</h1>
      {subtitle ? <p className="cs-subtitle">{subtitle}</p> : null}
      <MetaRow items={meta.filter((m) => !m.scope)} />
      <MetaRow items={meta.filter((m) => m.scope)} />
      <hr className="cs-div" />
    </>
  );
}
