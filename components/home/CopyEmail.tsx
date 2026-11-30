"use client";

import { useRef, useState } from "react";
import { EMAIL } from "@/components/home/home-data";

/** The address book with an @ inside: the Email icon from the approved hero links. */
export function EmailIcon({ size = 20 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden focusable="false">
      <path
        d="M13 2H12.5C8.72877 2 6.84314 2 5.67157 3.17158C4.5 4.34315 4.5 6.22877 4.5 10V14C4.5 17.7712 4.5 19.6569 5.67157 20.8284C6.84315 22 8.72876 22 12.5 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22877 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6 6H3M6 12H3M6 18H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <g transform="translate(12.75 12) scale(0.42) translate(-12 -12)">
        <path
          d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <path
          d="M18 20.0007C16.3287 21.2561 14.2512 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12V13C22 14.6569 20.6569 16 19 16C17.3431 16 16 14.6569 16 13V8"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** "Email" copies the address (never opens a mail client) and confirms with "Copied". */
export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const timer = useRef(0);
  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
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
    setStatus(ok ? "Email address copied" : EMAIL);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <>
      <button type="button" className={`h-link${copied ? " is-copied" : ""}`} onClick={copy} aria-label={`Copy email address ${EMAIL}`}>
        <EmailIcon />
        <span className="h-lbl" aria-hidden>
          <span data-lbl="">Email</span>
          <span data-copied="">Copied</span>
        </span>
      </button>
      <span className="cs-sr" aria-live="polite">
        {status}
      </span>
    </>
  );
}
