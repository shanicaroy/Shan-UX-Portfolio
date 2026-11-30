"use client";

import { useState } from "react";
import { siteConfig } from "@/content/config";

const ROBOTO = '"Roboto", "Helvetica Neue", Arial, sans-serif';
const INTER = '"Inter", "Helvetica Neue", Arial, sans-serif';
const fluid = (px: number, min: number) => `clamp(${min}px, ${((px / 1728) * 100).toFixed(3)}vw, ${px}px)`;

const EMAIL = siteConfig.social.email;
const LINKS = [
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "Email", email: true as const },
  { label: "X", href: siteConfig.social.x },
  { label: "Medium", href: siteConfig.social.medium },
  { label: "Github", href: siteConfig.social.github },
];

/**
 * Footer: the copyright on the left and the social links on the right, all at
 * the same size. On hover a link fades to the accent colour and an underline
 * grows in from the left (no bold jump). The Email item copies the address
 * instead of opening a mail client and shows an on-theme "Copy"/"Copied"
 * tooltip. The hover styles live in globals.css (.ft-link).
 */
export default function Footer() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked — nothing to do; the label stays "Copy".
    }
  }

  return (
    <footer style={{ color: "#6d707c" }}>
      <div
        className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
        style={{
          paddingLeft: "clamp(20px, 2.6vw, 45px)",
          paddingRight: "clamp(20px, 4.22vw, 73px)",
          paddingTop: "clamp(18px, 1.3vw, 22px)",
          paddingBottom: "clamp(24px, 2vw, 34px)",
          fontFamily: ROBOTO,
        }}
      >
        <p style={{ fontSize: fluid(21, 14) }}>&copy; Shanica Roy 2026</p>

        <nav aria-label="Social">
          <ul className="flex flex-wrap items-center" style={{ columnGap: "clamp(18px, 1.91vw, 33px)", rowGap: "10px", fontSize: fluid(21, 14) }}>
            {LINKS.map((link) =>
              "email" in link ? (
                <li key="Email" className="relative">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="ft-link group/email relative inline-grid text-left"
                    aria-label={`Copy email address ${EMAIL}`}
                  >
                    <span className="col-start-1 row-start-1">Email</span>
                    <EmailTooltip copied={copied} />
                  </button>
                </li>
              ) : (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ft-link relative inline-grid"
                  >
                    <span className="col-start-1 row-start-1">{link.label}</span>
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

/** On-theme accent tooltip above the Email button, with a caret and a copy icon. */
function EmailTooltip({ copied }: { copied: boolean }) {
  return (
    <span className="pointer-events-none absolute bottom-[calc(100%+14px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap">
      <span
        className="relative inline-flex translate-y-1 scale-95 items-center gap-1.5 rounded-[10px] bg-[color:var(--cs-ink,#1a1a1d)] px-4 py-2.5 text-[14px] font-semibold text-[color:var(--cs-bg,#ffffff)] opacity-0 transition-all duration-200 ease-[cubic-bezier(.22,1,.36,1)] group-hover/email:translate-y-0 group-hover/email:scale-100 group-hover/email:opacity-100"
        style={{ fontFamily: INTER }}
        role="status"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          {copied ? (
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <>
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </>
          )}
        </svg>
        {copied ? "Copied" : "Copy"}
      </span>
      <span className="absolute -bottom-[6px] left-1/2 h-[13px] w-[13px] -translate-x-1/2 rotate-45 rounded-[3px] bg-[color:var(--cs-ink,#1a1a1d)] opacity-0 transition-opacity duration-200 group-hover/email:opacity-100" />
    </span>
  );
}
