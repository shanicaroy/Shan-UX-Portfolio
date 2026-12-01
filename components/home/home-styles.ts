// Home page styles: the case-study system (tokens, type, themes) plus the
// home layout: intro beside experience, the colour band, the two work tabs,
// project cards, testimonials and the phone bottom bar. Approved in home page
// preview v15. Flat: no drop shadows; black and grey only.
import { shanOrbCss } from "@/content/shan-orb-styles";
import { minCss } from "@/lib/min-css";

const squiggle = (c: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 8' preserveAspectRatio='none'><path d='M1 5.2C9 2.2 15 2.2 23 5s14 2.8 22 0 14-2.8 22 0 14 2.8 22 0 14-2.8 22 0 7 1.4 8 1.2' fill='none' stroke='${c}' stroke-width='2' stroke-linecap='round'/></svg>`
  )}")`;

export const homeCss = minCss(shanOrbCss + `
/* ---------- Home page, in the case study system ---------- */

/* top bar: Dubai time on the left (opens the theme dial), site links on the right */
.cs-home .cs-breadcrumb{ justify-content:space-between; gap:16px; border-bottom:0 !important; }
.h-nav{ display:flex; align-items:center; gap:2px; }
.h-nav a{ display:inline-flex; align-items:center; gap:5px; min-height:32px; padding:0 10px; border-radius:8px; font-weight:500; font-size:12px; line-height:1.2; color:var(--cs-muted); text-decoration:none; transition:color 160ms, background-color 160ms; }
.h-nav a:hover{ color:var(--cs-ink); background:color-mix(in srgb, var(--cs-ink) 5%, transparent); }
.h-nav a[aria-current="page"]{ color:var(--cs-ink); }
.h-nav a svg{ width:14px; height:14px; }
/* Resume carries its document icon on the right */
.h-nav a .h-nav-ic{ display:flex; color:var(--cs-muted); transition:color 160ms; }
.h-nav a:hover .h-nav-ic{ color:var(--cs-ink); }
.h-place:focus-visible, .h-nav a:focus-visible, .h-link:focus-visible, .h-tab:focus-visible, .h-tabbar a:focus-visible{ outline:2px solid var(--accent); outline-offset:3px; border-radius:4px; }

/* layout: no left rail on the home page */
.cs-home{ overflow-x:clip; }
.cs-home .cs-page{ grid-template-columns:minmax(0,1fr); grid-template-areas:"bc" "main"; column-gap:0; }
/* side gutters as on the first live portfolio (119 of its 1728px frame = 6.887vw: 99px at 1440);
   the content stops growing at 1280px, so very wide screens get wider margins.
   The colour band stays edge to edge, and the footer lines up with the column. */
@media (min-width: 768px){
  .cs-home .cs-page, .cs-home .cs-footerwrap{ max-width:calc(1280px + 13.774vw); }
  .cs-home .cs-page{ padding-left:6.887vw; padding-right:6.887vw; }
  .cs-home .cs-footerwrap footer > div{ padding-left:6.887vw !important; padding-right:6.887vw !important; }
}
.cs-home .cs-content{ max-width:none; padding-top:8px; }
.h-hero{ display:grid; grid-template-columns:minmax(0,1fr) minmax(340px, 500px); column-gap:72px; align-items:end; }
.h-intro .cs-h1, .h-intro .cs-subtitle{ max-width:620px; }
.h-xp .h-exp{ margin-top:14px; }
.cs-home .cs-div{ margin-top:56px; max-width:none; }
.h-work{ margin-top:44px; scroll-margin-top:72px; }

/* the colour band above the photo, edge to edge */
.h-band{ position:relative; height:120px; margin:0 calc(50% - 50vw); touch-action:none; }
.h-band canvas{ position:absolute; inset:0; display:block; width:100%; height:100%; }

/* intro: the photo, then three groups 28px apart (headline, clients, links) */
.cs .h-avatar{ display:block; border-radius:50%; object-fit:cover; animation:cs-logo-settle 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.h-intro{ display:flex; flex-direction:column; gap:28px; }
.h-lead .cs-subtitle{ margin-top:8px; }
.h-clientrow .h-note{ margin:0; }
.h-clientrow .h-clients{ margin-top:10px; }

/* LinkedIn, Email, Resume: icons divided by thin rules; the label slides out on hover
   (always shown on touch screens) */
.h-links{ display:flex; flex-wrap:wrap; align-items:center; gap:10px 0; }
.h-link{ appearance:none; position:relative; display:inline-flex; align-items:center; gap:0; padding:4px 0; border:0; border-radius:6px; background:none; font:inherit; font-weight:500; font-size:15px; line-height:1; letter-spacing:-0.01em; color:var(--cs-muted); text-decoration:none; cursor:pointer; transition:color 200ms; }
.h-link:hover{ color:var(--cs-ink); }
.h-link svg{ width:20px; height:20px; flex:none; transition:transform 320ms cubic-bezier(0.22, 1, 0.36, 1); }
.h-link:hover svg{ transform:translateY(-1px); }
.h-lbl{ display:inline-grid; margin-left:8px; white-space:nowrap; }
.h-lbl > span{ grid-area:1 / 1; transition:opacity 180ms; }
.h-link [data-copied]{ color:var(--cs-ink); opacity:0; }
.h-link.is-copied [data-lbl]{ opacity:0; }
.h-link.is-copied [data-copied]{ opacity:1; }
.h-sep{ flex:none; width:1px; height:18px; margin:0 18px; background:color-mix(in srgb, var(--cs-ink) 22%, transparent); }
.h-links[data-links="hover"] .h-lbl{ max-width:0; margin-left:0; opacity:0; overflow:hidden; transition:max-width 420ms cubic-bezier(0.22, 1, 0.36, 1), margin-left 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms; }
.h-links[data-links="hover"] .h-link:hover .h-lbl, .h-links[data-links="hover"] .h-link:focus-visible .h-lbl, .h-links[data-links="hover"] .h-link.is-copied .h-lbl{ max-width:90px; margin-left:8px; opacity:1; }
.h-links[data-links="hover"] .h-sep{ margin:0 14px; }
@media (hover: none){ .h-links[data-links="hover"] .h-lbl{ max-width:none; margin-left:8px; opacity:1; } }

/* sections */
.h-section{ scroll-margin-top:72px; }
.h-section + .h-section{ margin-top:64px; }
.h-note{ margin:10px 0 0; font-weight:500; font-size:12px; line-height:1.45; color:var(--cs-muted); }

/* logos: the exact files, at their own shape. No frame, border, tile or added corners in any theme.
   EY switches to its light-lettered version on Dark. */
.h-logo{ display:inline-flex; flex:none; height:28px; }
.h-logo img{ display:block; width:auto; height:100%; }
.h-logo .lg-night{ display:none; }
html[data-cs-theme="dark"] .h-logo .lg-day{ display:none; }
html[data-cs-theme="dark"] .h-logo .lg-night{ display:block; }

/* clients */
.h-clients{ display:flex; flex-wrap:wrap; gap:10px 26px; margin:12px 0 0; padding:0; list-style:none; }
.h-clients li{ display:flex; align-items:center; gap:9px; font-weight:500; font-size:14px; letter-spacing:-0.015em; color:var(--cs-ink); }

/* experience: no line above the first row or below the last */
.h-exp{ margin:18px 0 0; padding:0; list-style:none; }
.h-exp li{ display:grid; grid-template-columns:30px minmax(0,1fr) auto; align-items:center; gap:12px; min-height:56px; padding:10px 0; border-bottom:1px solid var(--cs-line); }
.h-exp li:last-child{ border-bottom:0; }
.h-exp .h-logo{ justify-self:start; }
.h-exp .h-co{ display:flex; flex-wrap:wrap; align-items:baseline; gap:2px 12px; min-width:0; }
.h-exp strong{ font-weight:500; font-size:14px; letter-spacing:-0.015em; color:var(--cs-ink); }
.h-exp .h-role{ font-weight:500; font-size:13px; color:var(--cs-muted); }
.h-exp .h-yr{ font-weight:500; font-size:13px; color:var(--cs-muted); font-variant-numeric:tabular-nums; }

/* selected work: two tabs; the open one is filled */
.h-work{ --tab-r:var(--r-control, 8px); }
.h-work .cs-h2{ margin-top:0; }
.h-tabs{ position:relative; display:inline-flex; align-items:center; margin-top:18px; }
.h-tab{ appearance:none; position:relative; z-index:1; display:inline-flex; align-items:center; justify-content:center; gap:7px; border:0; background:none; font:inherit; font-weight:500; font-size:13px; letter-spacing:-0.01em; white-space:nowrap; color:var(--cs-muted); cursor:pointer; transition:color 260ms cubic-bezier(0.22, 1, 0.36, 1); }
.h-tab:hover{ color:var(--cs-ink); }
.h-tab[aria-selected="true"]{ color:var(--cs-ink); }
.h-tab-ic{ display:flex; }
.h-tab-ic svg{ width:16px; height:16px; }
.h-count{ font-size:11px; line-height:17px; font-variant-numeric:tabular-nums; color:var(--cs-muted); transition:color 260ms, background-color 260ms; }
.h-tab-ind{ position:absolute; z-index:0; left:0; top:4px; bottom:4px; width:0; pointer-events:none; transition:transform 440ms cubic-bezier(0.22, 1, 0.36, 1), width 440ms cubic-bezier(0.22, 1, 0.36, 1), background-color 260ms; }

[data-tab-style="c"] .h-tabs{ gap:8px; }
[data-tab-style="c"] .h-tab{ height:36px; padding:0 16px 0 14px; border-radius:var(--tab-r); transition:color 260ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 260ms; }
[data-tab-style="c"] .h-tab::before{ content:""; position:absolute; inset:0; z-index:-1; border-radius:inherit; background:color-mix(in srgb, var(--cs-ink) 6%, transparent); transition:opacity 260ms; }
[data-tab-style="c"] .h-tab[aria-selected="true"]::before{ opacity:0; }
[data-tab-style="c"] .h-tab[aria-selected="true"], [data-tab-style="c"] .h-tab[aria-selected="true"] .h-count{ color:var(--cs-bg); }
[data-tab-style="c"] .h-tab-ind{ top:0; bottom:0; border-radius:var(--tab-r); background:var(--cs-ink); transition:transform 440ms cubic-bezier(0.22, 1, 0.36, 1), width 440ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 260ms, background-color 260ms; }

.h-panel[hidden]{ display:none; }
/* switching to the shorter tab never pulls the page up: the project area keeps a minimum height */
.h-panel{ min-height:min(calc(100vh - 140px), 920px); overflow-anchor:none; }
.h-grid{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:48px 24px; margin-top:28px; }
.h-card.is-in{ animation:cs-reveal 520ms cubic-bezier(0.22, 1, 0.36, 1) both; animation-delay:calc(var(--i, 0) * 60ms); }

/* project card: square cover (no corner radius on assets), caption in the case study type */
.h-card{ display:block; color:inherit; text-decoration:none; outline:none; }
.h-card.is-static{ cursor:default; }   /* no case study page yet, so not a link */
.h-cover{ position:relative; aspect-ratio:743 / 525; overflow:hidden; border-radius:0; background:var(--cs-surface); container-type:inline-size; }
.h-cover > video, .h-cover > img{ position:absolute; inset:0; display:block; width:100%; height:100%; object-fit:cover; transition:transform 900ms cubic-bezier(0.22, 1, 0.36, 1); }
a.h-card:hover .h-cover > video, a.h-card:hover .h-cover > img, a.h-card:hover .shan-stage{ transform:scale(1.018); }
.h-card:focus-visible .h-cover{ outline:2px solid var(--accent); outline-offset:3px; }
.h-cap{ margin-top:12px; }
.h-meta{ margin:0; font-weight:500; font-size:13px; line-height:1.35; letter-spacing:-0.01em; color:var(--cs-muted); }
.h-titlerow{ display:flex; align-items:flex-end; justify-content:space-between; gap:12px; margin-top:4px; }
.h-title{ min-width:0; margin:0; font-weight:500; font-size:16px; line-height:1.35; letter-spacing:-0.025em; color:var(--cs-ink); transition:color 200ms; }
.h-nda{ display:inline-flex; flex:none; align-items:center; gap:5px; font-weight:500; font-size:13px; line-height:1.35; letter-spacing:0.02em; color:var(--cs-muted); }
.h-nda svg{ width:14px; height:14px; }
a.h-card:hover .h-title{ color:color-mix(in srgb, var(--cs-ink) 72%, var(--cs-bg)); }

/* Shan 2.0 cover: the orb styles come from content/shan-orb-styles.ts */

/* ---------- testimonials: one quote at a time, the chosen one on the page with no card ---------- */
.h-tm{ margin-top:44px; scroll-margin-top:72px; }
.h-tm .cs-h2{ margin-top:0; }
.tm{ margin-top:24px; }
.tm-q{ margin:0; }
.tm-q p{ max-width:860px; margin:0; font-weight:500; font-size:22px; line-height:1.48; letter-spacing:-0.026em; color:var(--cs-ink); text-wrap:pretty; }
.tm-av{ display:grid; place-items:center; flex:none; width:40px; height:40px; border-radius:50%; object-fit:cover; background:color-mix(in srgb, var(--cs-ink) 10%, var(--cs-bg)); color:var(--cs-muted); }
.tm-person{ display:flex; align-items:center; gap:12px; min-width:0; }
.tm-id{ display:flex; flex-direction:column; min-width:0; }
.tm-id strong{ font-weight:500; font-size:14px; letter-spacing:-0.015em; color:var(--cs-ink); }
.tm-id span{ font-weight:500; font-size:13px; color:var(--cs-muted); }
/* where we worked together: their company's logo, and mine when it differs */
.tm-rel{ display:inline-flex; flex-wrap:wrap; align-items:center; gap:6px 18px; min-width:0; font-weight:500; font-size:12px; line-height:1.35; color:var(--cs-muted); }
.tm-co{ display:inline-flex; align-items:center; gap:8px; }
.tm-co .h-logo{ height:20px; }
/* LinkedIn */
.tm-in{ display:inline-grid; place-items:center; flex:none; width:32px; height:32px; border-radius:var(--r-control, 8px); color:var(--cs-muted); transition:color 180ms, background-color 180ms; }
.tm-in svg{ width:17px; height:17px; }
.tm-in:hover{ color:var(--cs-ink); background:color-mix(in srgb, var(--cs-ink) 6%, transparent); }
.tm-in:focus-visible{ outline:2px solid var(--accent); outline-offset:2px; }
/* the names: a tint slides to the chosen one */
/* the quote, on the page */
.tm-say{ grid-area:1 / 1; display:flex; flex-direction:column; gap:22px; margin:0; transition:opacity 360ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1); }
.tm-say[aria-hidden="true"]{ opacity:0; transform:translateY(8px); pointer-events:none; visibility:hidden; transition:opacity 200ms, transform 200ms, visibility 0s 200ms; }
.tm-say[aria-hidden="true"]{ position:absolute; top:0; left:0; right:0; }   /* the area fits the quote on show, so short quotes leave no gap */
.tm-say-foot{ display:flex; align-items:center; gap:14px; }
.tm-q p + p{ margin-top:0.7em; }
.cs .tm-av{ border-radius:50%; }   /* photos stay round (images are square elsewhere by rule) */

/* phone: a floating bottom bar replaces the top links (the site's mobile decision); flat, no shadow */
.h-tabbar{ display:none; position:fixed; left:50%; bottom:calc(14px + env(safe-area-inset-bottom)); z-index:55; gap:2px; padding:8px; border-radius:var(--r-card); transform:translateX(-50%);
  background:color-mix(in srgb, var(--cs-bg) 74%, transparent); box-shadow:inset 0 0 0 0.5px color-mix(in srgb, var(--cs-ink) 18%, transparent);
  -webkit-backdrop-filter:blur(16px) saturate(1.2); backdrop-filter:blur(16px) saturate(1.2); }
.h-tabbar a, .h-tabbar button{ appearance:none; position:relative; z-index:1; border:0; background:none !important; font:inherit; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:4px; min-width:72px; padding:9px 10px 8px; border-radius:var(--r-group); font-weight:500; font-size:11px; line-height:1.1; color:var(--cs-muted); text-decoration:none; transition:color 260ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1); -webkit-tap-highlight-color:transparent; }
.h-tabbar svg{ width:24px; height:24px; }
.h-tabbar a:active, .h-tabbar button:active{ transform:scale(0.92); }
.h-tabbar .is-on{ color:var(--cs-ink); }
.h-tabbar button:focus-visible{ outline:2px solid var(--accent); outline-offset:2px; }
.h-tabbar .ti{ width:24px; height:24px; }
.h-tabbar-ind{ position:absolute; z-index:0; top:8px; bottom:8px; left:0; width:0; border-radius:var(--r-group); background:color-mix(in srgb, var(--cs-ink) 8%, transparent); transition:transform 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1); pointer-events:none; }

/* ---------- desktop: the photo is centred on the band's bottom edge; Experience starts 28px below the band ---------- */
@media (min-width: 1024px){
  .h-hero{ position:relative; margin-top:28px; }
  .h-hero .h-avatar{ position:absolute; left:0; top:-68px; z-index:1; width:80px; height:80px; margin:0; box-shadow:0 0 0 3px var(--cs-bg); }
  .h-intro{ align-self:start; padding-top:36px; }
}

/* ---------- tablet: the band is full width, the same as desktop; the photo sits on its edge ---------- */
@media (max-width: 1023px){
  .h-hero{ grid-template-columns:minmax(0,1fr); row-gap:44px; }
  .h-hero .h-avatar{ position:relative; z-index:1; width:80px; height:80px; margin:-40px 0 0; box-shadow:0 0 0 3px var(--cs-bg); }
}

/* ---------- phone ---------- */
@media (max-width: 767px){
  .h-nav{ display:none; }
  .h-tabbar{ display:flex; }
  .cs-home .cs-theme{ bottom:calc(84px + env(safe-area-inset-bottom)); }
  .cs-home .cs-theme-trigger{ visibility:hidden; }
  .cs-home .cs-footerwrap{ padding-bottom:84px; }
  .h-section + .h-section{ margin-top:52px; }
  .cs-home .cs-div{ margin-top:44px; }
  .h-work, .h-tm{ margin-top:36px; }
  .h-grid{ grid-template-columns:minmax(0,1fr); gap:36px; }
  .h-exp .h-co{ flex-direction:column; gap:2px; }
  .h-sep{ margin:0 14px; }
  .tm-q p{ font-size:17px; }
}
/* no colour band on phones */
@media (max-width: 599px){
  .h-band{ display:none; }
  .h-hero{ margin-top:24px; }
  .h-hero .h-avatar{ width:72px; height:72px; margin:0; box-shadow:none; }
}

@media (prefers-reduced-motion: reduce){
  .h-card.is-in, .h-avatar, .shan-orb, .shan-orb i{ animation:none; }
  .h-cover > video, .h-cover > img, .shan-stage, .h-tabbar-ind, .h-lbl, .h-link svg, .tm-say{ transition:none; }
}

/* =====================================================================
   One type scale (12 / 14 / 16 / 18 / 20 / 24, set in case-study-styles)
   and the larger desktop layout it sits in
   ===================================================================== */
/* top bar: the same 14px as the footer */
.h-nav a{ font-size:var(--fs-sm); min-height:36px; }
.h-nav a svg{ width:16px; height:16px; }
/* hero */
.h-intro .cs-h1, .h-intro .cs-subtitle{ max-width:640px; }
.h-note{ font-size:var(--fs-sm); }
.h-clients li{ gap:10px; font-size:var(--fs-body); }
.h-clients .h-logo{ height:32px; }
.h-link{ font-size:var(--fs-body); }
/* experience */
.h-exp li{ grid-template-columns:36px minmax(0,1fr) auto; gap:14px; min-height:64px; }
.h-exp .h-logo{ height:32px; }
.h-exp strong{ font-size:var(--fs-body); }
.h-exp .h-role, .h-exp .h-yr{ font-size:var(--fs-sm); }
/* selected work */
[data-tab-style="c"] .h-tab{ height:40px; padding:0 18px 0 16px; }
.h-tab{ font-size:var(--fs-sm); }
.h-tab-ic svg{ width:18px; height:18px; }
.h-count{ font-size:var(--fs-cap); }
.h-meta, .h-nda{ font-size:var(--fs-sm); }
.h-nda svg{ width:16px; height:16px; }
.h-title{ font-size:var(--fs-lead); line-height:1.4; letter-spacing:-0.02em; }
.h-cap{ margin-top:14px; }
/* testimonials: the quote is lead size, never larger than the headline */
.tm-rel{ font-size:var(--fs-sm); }
.tm-co .h-logo{ height:22px; }
.tm-q p{ max-width:780px; font-size:var(--fs-lead); line-height:1.6; letter-spacing:-0.015em; }
.tm-id strong{ font-size:var(--fs-body); }
.tm-id span{ font-size:var(--fs-sm); }
/* the quotes not on show are clipped to the quote area, so a long one never adds space at the end of the page */
.tm-say[aria-hidden="true"]{ bottom:0; overflow:hidden; }
/* phone bar: labels at the 12px minimum */
.h-tabbar a, .h-tabbar button{ font-size:var(--fs-cap); }

@media (min-width: 1024px){
  .h-hero{ grid-template-columns:minmax(0,1fr) minmax(380px, 560px); column-gap:80px; }
  /* band and photo a step larger; the photo stays centred on the band's edge, Experience 28px below it */
  .h-band{ height:144px; }
  .h-hero .h-avatar{ top:-76px; width:96px; height:96px; }
  .h-intro{ padding-top:44px; }
}

/* =====================================================================
   Figma notes of 1 Dec 2026: no divider lines between the sections, the
   marked gap from the intro to Selected work, and the first-load rise
   ===================================================================== */
.h-work{ margin-top:64px; }
.h-tm{ margin-top:72px; }
@media (max-width: 767px){
  .h-work, .h-tm{ margin-top:56px; }
}
/* the intro rises in on load, as on the first portfolio (26px, 1.05s, staggered) */
.cs-home .h-band{ animation:cs-fade 0.9s ease both; }
.cs-home .h-intro > *, .cs-home .h-xp, .cs-home .h-work{ animation:cs-rise 1.05s cubic-bezier(0.22, 1, 0.36, 1) both; }
.cs-home .h-intro > :nth-child(1){ animation-delay:0.08s; }
.cs-home .h-intro > :nth-child(2){ animation-delay:0.24s; }
.cs-home .h-intro > :nth-child(3), .cs-home .h-xp{ animation-delay:0.4s; }
.cs-home .h-intro > :nth-child(4){ animation-delay:0.58s; }
.cs-home .h-work{ animation-delay:0.74s; }
@media (prefers-reduced-motion: reduce){
  .cs-home .h-band, .cs-home .h-intro > *, .cs-home .h-xp, .cs-home .h-work{ animation:none; }
}

/* ---------- testimonials (option A, chosen 1 Dec 2026): a count and two arrows beside
   the heading; a purple ring on Next shows the time to the next quote and stops while paused ---------- */
.tm-head{ display:flex; align-items:center; justify-content:space-between; gap:16px; }
.tm-ctl{ display:flex; flex:none; align-items:center; gap:6px; }
.tm-count{ margin-right:10px; font-weight:500; font-size:var(--fs-sm); line-height:1; color:var(--cs-muted); font-variant-numeric:tabular-nums; }
.tm-count b{ font-weight:600; color:var(--cs-ink); }
.tm-arrow{ appearance:none; position:relative; display:inline-grid; place-items:center; width:36px; height:36px; padding:0; border:0; border-radius:var(--r-control, 8px); background:color-mix(in srgb, var(--cs-ink) 6%, transparent); color:var(--cs-ink); cursor:pointer; transition:background-color 160ms, transform 160ms; }
.tm-arrow:hover{ background:color-mix(in srgb, var(--cs-ink) 11%, transparent); }
.tm-arrow:active{ transform:scale(0.95); }
.tm-arrow:focus-visible{ outline:2px solid var(--accent); outline-offset:2px; }
.tm-arrow svg{ width:18px; height:18px; }
.tm-arrow .tm-ring{ position:absolute; inset:0; width:100%; height:100%; overflow:visible; pointer-events:none; }
.tm-ring rect{ fill:none; stroke:var(--cs-chip, #7a5ab2); stroke-width:1.5; stroke-dasharray:1; stroke-dashoffset:1; animation-name:tm-ring; animation-timing-function:linear; animation-fill-mode:both; }
.h-tm.is-paused .tm-ring rect{ animation-play-state:paused; }
@keyframes tm-ring{ from{ stroke-dashoffset:1; } to{ stroke-dashoffset:0; } }
.tm-stage{ position:relative; display:grid; margin-top:24px; }
.tm-stage.is-sizing{ overflow:hidden; transition:height 420ms cubic-bezier(0.22, 1, 0.36, 1); }
@media (max-width: 767px){ .tm-count{ margin-right:6px; } .tm-stage{ margin-top:20px; } }
@media (prefers-reduced-motion: reduce){ .tm-arrow{ transition:none; } }

/* ---------- locked projects (VMware, EY; option A + B, chosen 1 Dec 2026): a frosted panel over
   the cover opens on two choices, then the password field or the ways to reach me ---------- */
.cs{ --lk-squiggle:${squiggle("#7a5ab2")}; --lk-err:#b3261e; }
html[data-cs-theme="dark"] .cs{ --lk-squiggle:${squiggle("#a78bda")}; --lk-err:#f2b8b5; }
.h-card.is-locked{ position:relative; }
.h-lock-open{ appearance:none; position:absolute; inset:0; z-index:1; width:100%; height:100%; margin:0; padding:0; border:0; background:none; cursor:pointer; }
.h-lock-open:focus-visible{ outline:2px solid var(--accent); outline-offset:3px; }
.h-card.is-locked:hover .h-cover > video, .h-card.is-locked:hover .h-cover > img{ transform:scale(1.018); }
.h-card.is-locked:hover .h-title{ color:color-mix(in srgb, var(--cs-ink) 72%, var(--cs-bg)); }
.lk{ position:absolute; inset:0; z-index:3; display:grid; place-items:center; padding:20px; background:color-mix(in srgb, var(--cs-bg) 74%, transparent); -webkit-backdrop-filter:blur(16px) saturate(1.1); backdrop-filter:blur(16px) saturate(1.1); opacity:0; transition:opacity 260ms; cursor:default; overflow:hidden; }
.lk.is-on{ opacity:1; }
.lk-x{ appearance:none; position:absolute; top:12px; right:12px; display:grid; place-items:center; width:32px; height:32px; padding:0; border:0; border-radius:var(--r-control, 8px); background:color-mix(in srgb, var(--cs-ink) 7%, transparent); color:var(--cs-ink); cursor:pointer; }
.lk-views{ position:relative; display:grid; width:100%; max-width:320px; }
.lk-view{ grid-area:1 / 1; display:flex; flex-direction:column; align-items:center; text-align:center; transition:opacity 260ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1); }
.lk-view[aria-hidden="true"]{ opacity:0; pointer-events:none; visibility:hidden; transition:opacity 200ms, transform 420ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s 420ms; }
.lk-view.is-left[aria-hidden="true"]{ transform:translateX(-36px); }
.lk-view.is-right[aria-hidden="true"]{ transform:translateX(36px); }
.lk.is-on .lk-view[aria-hidden="false"]{ animation:lk-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes lk-in{ from{ transform:translateY(8px); } to{ transform:none; } }
.lk-ic{ display:grid; place-items:center; width:40px; height:40px; border-radius:var(--r-group, 12px); background:color-mix(in srgb, var(--cs-chip) 13%, transparent); color:var(--cs-chip); }
.lk-ic svg{ width:20px; height:20px; }
.lk-t{ margin:12px 0 0; font-weight:600; font-size:var(--fs-body); letter-spacing:-0.02em; color:var(--cs-ink); }
.lk-s{ margin:4px 0 0; font-weight:500; font-size:var(--fs-sm); line-height:1.45; color:var(--cs-muted); }
.lk-choices{ display:flex; align-items:center; margin-top:14px; }
.lk-choice{ appearance:none; position:relative; padding:3px 0 7px; border:0; background:none; font:inherit; font-weight:500; font-size:var(--fs-sm); letter-spacing:-0.01em; color:var(--cs-ink); cursor:pointer; }
.lk-choice.is-muted{ color:var(--cs-muted); }
.lk-choice.is-muted:hover{ color:var(--cs-ink); }
.lk-choice span{ position:relative; }
.lk-choice span::after{ content:""; position:absolute; left:-3px; right:-3px; bottom:-7px; height:6px; background:var(--lk-squiggle) center / 100% 100% no-repeat; opacity:0; transform:scaleX(0.7) rotate(-1deg); transition:opacity 160ms, transform 220ms cubic-bezier(0.22, 1, 0.36, 1); }
.lk-choice:hover span::after, .lk-choice:focus-visible span::after{ opacity:1; transform:scaleX(1) rotate(-1deg); }
.lk-choice:focus-visible{ outline:0; }
.lk-sep{ width:1px; height:14px; margin:0 16px 4px; background:var(--cs-line); }
.lk-form{ position:relative; width:100%; margin-top:14px; }
.lk-form.is-shaking{ animation:lk-shake 380ms cubic-bezier(0.36, 0.07, 0.19, 0.97); }
@keyframes lk-shake{ 10%, 90%{ transform:translateX(-1px); } 20%, 80%{ transform:translateX(3px); } 30%, 50%, 70%{ transform:translateX(-5px); } 40%, 60%{ transform:translateX(5px); } }
.lk-form input{ width:100%; height:42px; padding:0 48px 0 14px; border:1px solid color-mix(in srgb, var(--cs-ink) 16%, transparent); border-radius:var(--r-group, 12px); background:var(--cs-bg); font:inherit; font-weight:500; font-size:var(--fs-sm); color:var(--cs-ink); outline:0; transition:border-color 180ms; }
.lk-form input:focus{ border-color:var(--cs-chip); }
.lk-form input::placeholder{ color:color-mix(in srgb, var(--cs-muted) 75%, transparent); }
.lk-form.is-wrong input{ border-color:var(--lk-err); }
.lk-go{ appearance:none; position:absolute; right:5px; top:5px; display:grid; place-items:center; width:32px; height:32px; padding:0; border:0; border-radius:var(--r-control, 8px); background:var(--cs-chip); color:#ffffff; cursor:pointer; }
html[data-cs-theme="dark"] .lk-go{ color:#0f0f11; }
.lk-msg{ min-height:18px; margin:6px 0 0; font-weight:500; font-size:var(--fs-cap); color:var(--lk-err); }
.lk-msg.is-ok{ color:var(--cs-chip); }
.lk-link{ appearance:none; margin-top:6px; padding:4px 2px; border:0; background:none; font:inherit; font-weight:500; font-size:var(--fs-sm); color:var(--cs-muted); text-decoration:underline; text-decoration-color:color-mix(in srgb, var(--cs-muted) 45%, transparent); text-underline-offset:4px; cursor:pointer; }
.lk-link:hover{ color:var(--cs-ink); }
.lk-actions{ display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:14px; }
.lk-btn{ appearance:none; display:inline-flex; align-items:center; gap:7px; height:38px; padding:0 14px; border:0; border-radius:var(--r-control, 8px); background:var(--cs-ink); color:var(--cs-bg); font:inherit; font-weight:500; font-size:var(--fs-sm); text-decoration:none; cursor:pointer; }
.lk-btn.is-quiet{ background:color-mix(in srgb, var(--cs-ink) 7%, transparent); color:var(--cs-ink); }
.lk-btn svg{ width:16px; height:16px; }
.lk :focus-visible{ outline:2px solid var(--cs-chip); outline-offset:2px; }
.lk input:focus-visible{ outline:0; }
.lk-ask + .lk-link, .lk-actions + .lk-link{ margin-top:10px; }
@media (max-width: 599px){ .lk-s{ display:none; } .lk{ padding:12px; } .lk-ic{ width:34px; height:34px; } }
@media (prefers-reduced-motion: reduce){ .lk, .lk-view{ transition:none; } .lk.is-on .lk-view[aria-hidden="false"], .lk-form.is-shaking{ animation:none; } }
`);
