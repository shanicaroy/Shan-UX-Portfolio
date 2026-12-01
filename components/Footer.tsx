"use client";

import { useRef, useState } from "react";
import { siteConfig } from "@/content/config";

const INTER = '"Inter", "Helvetica Neue", Arial, sans-serif';

const EMAIL = siteConfig.social.email;
const LINKS = [
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "Email", email: true as const },
  { label: "X", href: siteConfig.social.x },
  { label: "Medium", href: siteConfig.social.medium },
  { label: "Github", href: siteConfig.social.github },
];

/**
 * Footer: the copyright on the left and the social links on the right, in
 * Inter at 14px, the same size as the top menu. On hover a link fades to the
 * ink colour on a light tint (no bold jump). Email copies the address instead
 * of opening a mail client and confirms with a short note at the bottom of the
 * screen ("Email copied", option B, chosen 1 Dec 2026). The styles live in
 * globals.css (.ft-link, .ft-toast).
 */
export default function Footer() {
  // 0: no note, 1: the note is showing, 2: it is fading out (its text stays until it has gone)
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const timer = useRef(0);

  async function copyEmail() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
      // older browsers: copy through a hidden field
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.append(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    if (!ok) return;
    setPhase(1);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setPhase(2);
      timer.current = window.setTimeout(() => setPhase(0), 400);
    }, 2200);
  }

  return (
    <footer style={{ color: "#6d707c" }}>
      <div
        className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
        style={{
          paddingLeft: "clamp(20px, 2.6vw, 45px)",
          paddingRight: "clamp(20px, 4.22vw, 73px)",
          paddingTop: "20px",
          paddingBottom: "24px",
          fontFamily: `var(--inter, ${INTER})`,
        }}
      >
        <p style={{ fontSize: "var(--fs-sm, 14px)", fontWeight: 500 }}>&copy; Shanica Roy 2026</p>

        <nav aria-label="Social">
          <ul className="flex flex-wrap items-center" style={{ columnGap: "24px", rowGap: "10px", fontSize: "var(--fs-sm, 14px)", fontWeight: 500 }}>
            {LINKS.map((link) =>
              "email" in link ? (
                <li key="Email">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="ft-link relative inline-grid text-left"
                    aria-label={`Copy email address ${EMAIL}`}
                  >
                    <span className="col-start-1 row-start-1">Email</span>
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
      {/* a <p>, not a <div>: the footer's own padding rules target its <div> */}
      <p className={`ft-toast${phase === 1 ? " is-on" : ""}`} role="status" aria-live="polite">
        {phase ? (
          <>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Email copied
            <span className="ft-toast-addr">{EMAIL}</span>
          </>
        ) : null}
      </p>
    </footer>
  );
}
