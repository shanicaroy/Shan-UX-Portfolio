"use client";

import { useState, type FormEvent } from "react";
import { CaseThemeScript, ThemeDial, caseThemeCss } from "@/components/case/CaseTheme";
import { caseStudyCss } from "@/content/case-study-styles";

/** A small sign-in page in the case-study style. On success it goes back to the work. */
export default function OwnerSignIn() {
  const [password, setPassword] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "wrong" | "done">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState("busy");
    const res = await fetch("/api/owner", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    if (res && res.ok) {
      setState("done");
      const back = new URLSearchParams(window.location.search).get("next");
      window.location.href = back && back.startsWith("/") ? back : "/";
    } else setState("wrong");
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: caseStudyCss }} />
      <style dangerouslySetInnerHTML={{ __html: caseThemeCss }} />
      <CaseThemeScript />
      <main className="cs" id="main" style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px" }}>
        <form onSubmit={submit} className="cs-read" style={{ width: "min(380px, 100%)", marginTop: 0 }}>
          <h1 className="cs-h1">Sign in to manage comments</h1>
          <p className="cs-subtitle" style={{ marginTop: 6 }}>Keep or delete comments on your case studies. Signed in, the copy protection is off in this browser.</p>
          <label className="cs-sr" htmlFor="owner-password">Password</label>
          <input
            id="owner-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (state === "wrong") setState("idle");
            }}
            placeholder="Password"
            style={{ width: "100%", marginTop: 20, height: 40, padding: "0 12px", borderRadius: "var(--r-control, 8px)", border: "1px solid var(--cs-line)", background: "var(--cs-bg)", color: "var(--cs-ink)", font: "inherit", fontSize: 14 }}
          />
          {state === "wrong" ? <p className="cs-c-error" role="alert" style={{ marginLeft: 0 }}>That password didn't work.</p> : null}
          <button type="submit" className="cs-c-act is-keep" disabled={state === "busy"} style={{ marginTop: 16, height: 36, padding: "0 16px" }}>
            {state === "busy" ? "Signing in" : "Sign in"}
          </button>
        </form>
        <ThemeDial />
      </main>
    </>
  );
}
