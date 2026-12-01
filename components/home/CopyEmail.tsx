"use client";

import { useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { EMAIL } from "@/components/home/home-data";

/** The envelope: the Email icon in the hero links (chosen Dec 2026). */
export function EmailIcon({ size = 20 }: { size?: number }) {
  return <HugeiconsIcon icon={Mail01Icon} size={size} strokeWidth={1.5} aria-hidden />;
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
