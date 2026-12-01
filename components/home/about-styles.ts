import { minCss } from "@/lib/min-css";
// About page styles, layered on the case-study system and the home page
// styles (same tokens, type scale, gutters, top bar, footer and themes).
// Images keep square corners, by rule.

export const aboutCss = minCss(`
/* ---------- About, in the home page system ---------- */
.cs-about .cs-content{ padding-top:56px; }

/* intro: heading and details, then the text; the desk photo on the right
   (the same two columns as the home intro and Experience) */
.ab-hero{ display:grid; grid-template-columns:minmax(0,1fr) minmax(380px, 560px); column-gap:80px; grid-template-areas:"head photo" "text photo"; grid-template-rows:auto 1fr; align-items:start; }
.ab-head{ grid-area:head; }
.ab-text{ grid-area:text; margin-top:36px; }
.ab-hero > .ab-photo{ grid-area:photo; }
.ab-photo{ margin:0; }
.cs .ab-photo img, .cs .ab-shot img{ display:block; width:100%; height:auto; border-radius:0; background:var(--cs-surface); }
.ab-tags{ margin-top:16px; }
.ab-body{ max-width:640px; }
.ab-body p{ margin:0; font-weight:500; font-size:var(--fs-body); line-height:1.62; letter-spacing:-0.018em; color:var(--cs-ink); }
.ab-body p + p{ margin-top:16px; }

/* facts: label and value rows, the same rows as Experience on the home page */
.ab-facts{ max-width:640px; margin:32px 0 0; }
.ab-facts > div{ display:grid; grid-template-columns:120px minmax(0,1fr); gap:16px; align-items:baseline; padding:14px 0; border-bottom:1px solid var(--cs-line); }
.ab-facts > div:last-child{ border-bottom:0; }
.ab-facts dt{ font-weight:500; font-size:var(--fs-sm); line-height:1.4; color:var(--cs-muted); }
.ab-facts dd{ margin:0; font-weight:500; font-size:var(--fs-body); line-height:1.4; letter-spacing:-0.02em; color:var(--cs-ink); }

/* photos: three rows of two; each pair shares the row in proportion to its width,
   captions in the same type as the project cards */
.ab-gallery{ display:flex; flex-direction:column; gap:56px; margin-top:96px; }
.ab-row{ display:flex; gap:24px; }
.ab-row.is-start{ align-items:flex-start; }
.ab-row.is-end{ align-items:flex-end; }
.ab-shot{ min-width:0; margin:0; }
.ab-shot .h-cap{ display:flex; flex-direction:column; }
.ab-shot .h-title{ margin-top:4px; }

/* sections */
.ab-section{ margin-top:96px; }
.ab-section .cs-h2{ margin:0; }
.ab-intro{ max-width:640px; margin:8px 0 0; font-weight:400; font-size:var(--fs-lead); line-height:1.5; letter-spacing:-0.02em; color:var(--cs-muted); }

/* people leadership: three columns, the number at the largest size on the scale */
.ab-pillars{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:32px 48px; margin:36px 0 0; padding:0; list-style:none; }
.ab-pillars li{ display:flex; flex-direction:column; }
.ab-cat{ font-weight:500; font-size:var(--fs-cap); line-height:1.4; letter-spacing:0.01em; color:var(--cs-muted); }
.ab-num{ margin-top:10px; font-weight:600; font-size:var(--fs-h1); line-height:1.2; letter-spacing:-0.028em; color:var(--cs-ink); font-variant-numeric:tabular-nums; }
.ab-label{ margin-top:4px; font-weight:500; font-size:var(--fs-sm); line-height:1.4; color:var(--cs-muted); }
.ab-pillars p{ margin:14px 0 0; font-weight:500; font-size:var(--fs-sm); line-height:1.6; letter-spacing:-0.01em; color:var(--cs-muted); }

/* design philosophy: text on the left, photo on the right */
.ab-philo{ display:grid; grid-template-columns:minmax(0,1fr) minmax(380px, 560px); column-gap:80px; align-items:start; }
.ab-philo .ab-body{ margin-top:20px; }

/* first load: the intro rises in, as on the home page */
.cs-about .ab-head, .cs-about .ab-text, .cs-about .ab-hero > .ab-photo{ animation:cs-rise 1.05s cubic-bezier(0.22, 1, 0.36, 1) both; }
.cs-about .ab-head{ animation-delay:0.08s; }
.cs-about .ab-hero > .ab-photo{ animation-delay:0.24s; }
.cs-about .ab-text{ animation-delay:0.4s; }

/* tablet and phone: one column; the desk photo after the heading */
@media (max-width: 1023px){
  .ab-hero{ grid-template-columns:minmax(0,1fr); grid-template-areas:"head" "photo" "text"; grid-template-rows:auto; }
  .ab-hero > .ab-photo{ margin-top:32px; max-width:560px; }
  .ab-philo{ grid-template-columns:minmax(0,1fr); row-gap:32px; }
  .ab-philo .ab-photo{ max-width:560px; }
}
@media (max-width: 767px){
  .cs-about .cs-content{ padding-top:24px; }
  .ab-gallery{ gap:36px; margin-top:64px; }
  .ab-row{ flex-direction:column; gap:36px; }
  .ab-shot{ flex-basis:auto !important; width:100%; }
  .ab-section{ margin-top:64px; }
  .ab-pillars{ grid-template-columns:minmax(0,1fr); gap:28px; }
  .ab-facts > div{ grid-template-columns:100px minmax(0,1fr); }
}
@media (prefers-reduced-motion: reduce){
  .cs-about .ab-head, .cs-about .ab-text, .cs-about .ab-hero > .ab-photo{ animation:none; }
}
`);
