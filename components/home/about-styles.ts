import { minCss } from "@/lib/min-css";
// About page styles (editorial, Dec 2026), layered on the case-study system and
// the home page styles: same tokens, type scale, gutters, top bar, footer and
// themes. Images keep square corners, by rule. Motion comes from the scroll
// reveal and the section lines.

export const aboutCss = minCss(`
/* ---------- shared ---------- */
.cs-about .cs-content{ padding-top:56px; }
.cs .ab-shot img, .cs .aa-portrait img, .cs .aa-philo-photo img{ display:block; width:100%; height:auto; border-radius:0; background:var(--cs-surface); }
.ab-shot{ min-width:0; margin:0; }
.ab-img{ display:block; overflow:hidden; background:var(--cs-surface); }
.ab-shot .h-cap{ display:flex; flex-direction:column; }
.ab-shot .h-title{ margin-top:4px; }
.ab-body{ max-width:640px; }
.ab-body p{ margin:0; font-weight:500; font-size:var(--fs-body); line-height:1.62; letter-spacing:-0.018em; color:var(--cs-ink); }
.ab-body p + p{ margin-top:16px; }
.cs-about .cs-section{ margin:0; }
.cs-about .cs-section .cs-h2{ margin:0; }
.cs-about .aa-sec, .aa .tk{ margin-top:104px; }
.aa-sublead{ max-width:640px; margin:10px 0 0; font-family:var(--inter); font-weight:400; font-size:var(--fs-lead); line-height:1.5; letter-spacing:-0.02em; color:var(--cs-muted); }
.aa-num{ font-family:var(--inter); font-weight:600; font-size:var(--fs-cap); line-height:1.6; color:var(--cs-chip); font-variant-numeric:tabular-nums; }
.aa-principles h3, .aa-lead-grid h3{ margin:0; font-family:var(--inter); font-weight:600; font-size:var(--fs-body); line-height:1.4; letter-spacing:-0.02em; color:var(--cs-ink); }
.aa-principles p, .aa-lead-grid p{ margin:6px 0 0; font-family:var(--inter); font-weight:500; font-size:var(--fs-body); line-height:1.6; letter-spacing:-0.018em; color:var(--cs-muted); }

/* ---------- intro: the bio beside the portrait ---------- */
.aa-hero{ display:grid; grid-template-columns:minmax(0,1fr) minmax(380px, 560px); column-gap:80px; align-items:start; }
.aa-intro .cs-subtitle{ max-width:640px; }
.aa-tags{ margin-top:16px; }
.aa-body{ margin-top:32px; }
.aa-portrait{ margin:0; }
.aa-wide{ margin-top:88px; }

/* ---------- experience and tool stack (like LinkedIn) ---------- */
.aa .xt{ margin-top:96px; }
.xt > .xt-v{ margin-top:28px; }
.xt-grid{ display:grid; grid-template-columns:minmax(0,1fr) minmax(240px, 320px); column-gap:80px; align-items:start; }
.xt-label{ margin:0 0 14px; font-family:var(--inter); font-weight:500; font-size:var(--fs-cap); line-height:1.4; color:var(--cs-muted); }
.xt p{ margin:0; }
.xt-role, .xt-name{ font-family:var(--inter); font-weight:600; font-size:var(--fs-body); line-height:1.4; letter-spacing:-0.02em; color:var(--cs-ink); }
.xt-co-line{ margin-top:2px !important; font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); line-height:1.4; color:var(--cs-ink); }
.xt-sub{ margin-top:2px !important; font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); line-height:1.4; color:var(--cs-muted); }
.xt-note{ margin-top:8px !important; max-width:560px; font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); line-height:1.55; letter-spacing:-0.01em; color:color-mix(in srgb, var(--cs-ink) 82%, var(--cs-bg)); }
.xt-li{ margin:0; padding:0; list-style:none; }
.xt-co{ display:grid; grid-template-columns:48px minmax(0,1fr); column-gap:16px; padding:22px 0; border-bottom:1px solid var(--cs-line); }
.xt-co:first-child{ padding-top:0; }
.xt-co:last-child{ border-bottom:0; padding-bottom:0; }
.xt-co > .h-logo{ height:40px; justify-content:center; }
.xt-co > .h-logo img{ max-width:48px; object-fit:contain; }
.xt-roles{ margin:16px 0 0; padding:0; list-style:none; }
.xt-roles > li{ position:relative; padding:0 0 18px 22px; }
.xt-roles > li:last-child{ padding-bottom:0; }
.xt-dot{ position:absolute; left:0; top:7px; width:9px; height:9px; border-radius:50%; background:color-mix(in srgb, var(--cs-ink) 26%, var(--cs-bg)); }
.xt-roles > li:first-child .xt-dot{ background:var(--cs-chip); }
.xt-roles > li:not(:last-child)::before{ content:""; position:absolute; left:4px; top:20px; bottom:2px; width:1px; background:var(--cs-line); }
.xt-clients{ display:flex; flex-wrap:wrap; align-items:center; gap:10px 16px; margin-top:12px !important; }
.xt-clients .xt-sub{ margin:0 !important; font-size:var(--fs-cap); }
.xt-clients .h-logo{ height:22px; }
/* the tool stack: each tool with its logo */
.xt-tools{ position:sticky; top:120px; }
.xt-tgroup + .xt-tgroup{ margin-top:24px; }
.xt-tname{ margin:0 0 10px !important; font-family:var(--inter); font-weight:600; font-size:var(--fs-sm); color:var(--cs-ink); }
.xt-tlist{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:12px 16px; margin:0; padding:0; list-style:none; }
.xt-tlist li{ display:flex; align-items:center; gap:10px; min-width:0; font-family:var(--inter); font-weight:500; font-size:var(--fs-body); line-height:1.35; letter-spacing:-0.015em; color:var(--cs-ink); }
.xt-tlogo{ flex:none; display:block; width:24px; height:24px; object-fit:contain; }
html[data-cs-theme="dark"] .xt-tlogo[data-dark="invert"]{ filter:invert(1); }
html[data-cs-theme="dark"] .xt-tlogo[data-dark="light"]{ filter:brightness(0) invert(0.92); }
.xt-tlogo.is-empty{ border-radius:6px; border:1px dashed color-mix(in srgb, var(--cs-ink) 24%, transparent); background:color-mix(in srgb, var(--cs-ink) 4%, transparent); }

/* ---------- how I work ---------- */
.aa-principles{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:40px 72px; margin:32px 0 0; padding:0; list-style:none; }
.aa-principles li{ display:grid; grid-template-columns:36px minmax(0,1fr); align-content:start; }
.aa-principles .aa-num{ grid-row:1 / span 2; padding-top:1px; }
.aa-principles h3, .aa-principles p{ grid-column:2; }

/* ---------- how I lead: the steps down a soft track, then four principles ---------- */
.aa-lead-p{ max-width:640px; margin:12px 0 0; font-family:var(--inter); font-weight:500; font-size:var(--fs-body); line-height:1.6; letter-spacing:-0.018em; color:var(--cs-ink); }
.aa-steps{ position:relative; display:flex; flex-direction:column; gap:14px; max-width:820px; margin:40px 0 0; padding:0; list-style:none; }
.aa-steps::before{ content:""; position:absolute; left:5px; top:10px; bottom:10px; width:2px; border-radius:2px; background:color-mix(in srgb, var(--cs-chip) 22%, transparent); }
.aa-steps li{ position:relative; display:grid; grid-template-columns:12px 120px minmax(0,1fr); column-gap:20px; align-items:baseline; }
.aa-dot{ align-self:center; width:12px; height:12px; border-radius:50%; background:var(--cs-chip); box-shadow:0 0 0 4px var(--cs-bg); }
.aa-steps strong{ font-family:var(--inter); font-weight:600; font-size:var(--fs-body); line-height:1.45; letter-spacing:-0.02em; color:var(--cs-ink); }
.aa-steps span:not(.aa-dot){ font-family:var(--inter); font-weight:500; font-size:var(--fs-body); line-height:1.45; letter-spacing:-0.018em; color:var(--cs-muted); }
.aa-lead-grid{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:40px 72px; margin-top:56px; }
.aa-kicker{ display:block; margin-bottom:6px; font-family:var(--inter); font-weight:500; font-size:var(--fs-cap); color:var(--cs-chip); }

/* ---------- people leadership ---------- */
.aa-people{ display:grid; grid-template-columns:minmax(0,0.7fr) minmax(0,1fr); gap:32px 80px; align-items:start; margin-top:36px; }
.aa-numbers{ display:flex; flex-direction:column; gap:28px; margin:0; }
.aa-numbers dt{ font-family:var(--inter); font-weight:600; font-size:var(--fs-h1); line-height:1.2; letter-spacing:-0.028em; color:var(--cs-ink); font-variant-numeric:tabular-nums; }
.aa-numbers dd{ margin:4px 0 0; font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); color:var(--cs-muted); }
.aa-notes{ margin:0; padding:0; list-style:none; display:flex; flex-direction:column; gap:12px; max-width:640px; }
.aa-notes li{ position:relative; padding-left:18px; font-family:var(--inter); font-weight:500; font-size:var(--fs-body); line-height:1.55; letter-spacing:-0.018em; color:var(--cs-ink); }
.aa-notes li::before{ content:""; position:absolute; left:0; top:0.6em; width:6px; height:6px; border-radius:50%; background:var(--cs-chip); }

/* ---------- upcoming talks: the next one as a quiet card, the rest in a line ---------- */
.tk p{ margin:0; }
.tk-event{ font-family:var(--inter); font-weight:600; font-size:var(--fs-body); line-height:1.4; letter-spacing:-0.02em; color:var(--cs-ink); }
.tk-muted{ margin-top:2px !important; font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); line-height:1.45; color:var(--cs-muted); }
.tk-up{ display:inline-flex; align-items:center; height:24px; padding:0 9px; border-radius:6px; background:color-mix(in srgb, var(--cs-chip) 12%, transparent); font-family:var(--inter); font-weight:500; font-size:var(--fs-cap); color:var(--cs-chip); white-space:nowrap; }
.tk-sessions{ display:flex; flex-direction:column; gap:8px; margin:12px 0 0; padding:0; list-style:none; }
.tk-sessions li{ display:flex; align-items:baseline; gap:10px; font-family:var(--inter); font-weight:500; font-size:var(--fs-body); line-height:1.45; letter-spacing:-0.018em; color:var(--cs-ink); }
.tk-kind{ flex:none; min-width:64px; font-size:var(--fs-cap); color:var(--cs-muted); }
.tk-card{ display:grid; grid-template-columns:220px minmax(0,1fr); gap:20px 48px; max-width:880px; margin-top:24px; padding:28px; border:1px solid var(--cs-line); border-radius:var(--r-card, 20px); }
.tk-date{ margin-top:14px !important; font-family:var(--inter); font-weight:600; font-size:var(--fs-h2); line-height:1.35; letter-spacing:-0.022em; color:var(--cs-ink); }
.tk-flag{ display:inline-block; width:20px; height:15px; border-radius:3px; box-shadow:0 0 0 1px color-mix(in srgb, var(--cs-ink) 14%, transparent); vertical-align:-2px; object-fit:cover; }
.tk-place{ display:flex; align-items:center; gap:8px; }
.tk-also .tk-flag{ margin-left:2px; }
.tk-also{ margin-top:16px !important; font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); color:var(--cs-muted); }
.tk-also strong{ font-weight:600; color:var(--cs-ink); }

/* ---------- moments: three columns, busy and calm photos taking turns, each at its own shape ---------- */
.aa-moments{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); column-gap:24px; align-items:start; margin-top:32px; }
.aa-mcol{ display:flex; flex-direction:column; gap:32px; min-width:0; }
.aa-moments .ab-img img{ transition:transform 700ms cubic-bezier(0.22, 1, 0.36, 1); }
.aa-moments .ab-shot:hover .ab-img img{ transform:scale(1.03); }

/* ---------- philosophy: the first sentence pulled out, photo on the right ---------- */
.cs-about .aa-philo{ display:grid; grid-template-columns:minmax(0,1fr) minmax(380px, 560px); column-gap:80px; align-items:start; }
.aa-pull{ max-width:640px; margin:20px 0 24px; font-family:var(--inter); font-weight:500; font-size:var(--fs-h2); line-height:1.45; letter-spacing:-0.022em; color:var(--cs-ink); }
.aa-philo-photo{ margin:0; }

/* ---------- tablet and phone ---------- */
@media (max-width: 1023px){
  .aa-hero, .cs-about .aa-philo{ grid-template-columns:minmax(0,1fr); row-gap:32px; }
  .aa-portrait, .aa-philo-photo{ max-width:560px; }
  .xt-grid{ grid-template-columns:minmax(0,1fr); row-gap:40px; }
  .xt-tools{ position:static; }
  .aa-moments{ display:block; columns:2; column-gap:16px; }
  .aa-mcol{ display:contents; }
  .aa-moments .ab-shot{ break-inside:avoid; margin-bottom:28px; }
}
@media (max-width: 767px){
  .cs-about .cs-content{ padding-top:24px; }
  .aa-wide{ margin-top:56px; }
  .cs-about .aa-sec, .aa .tk, .aa .xt{ margin-top:72px; }
  .aa-principles, .aa-lead-grid{ grid-template-columns:minmax(0,1fr); gap:28px; }
  .aa-people{ grid-template-columns:minmax(0,1fr); }
  .aa-steps li{ grid-template-columns:12px minmax(0,1fr); row-gap:2px; }
  .aa-steps li > span:not(.aa-dot){ grid-column:2; }
  .aa-dot{ align-self:start; margin-top:6px; }
  .tk-card{ grid-template-columns:minmax(0,1fr); padding:20px; }
  .aa-moments{ column-gap:12px; }
  .aa-moments .ab-shot{ margin-bottom:22px; }
}
`);
