import { minCss } from "@/lib/min-css";
// ---------------------------------------------------------------------------
// Shared case-study stylesheet, scoped under `.cs`.
//
// One source of truth for every case study built on the template (CLM, Dell,
// VirtuBox, and the generic CaseStudy pages). A centered 1400px container with
// a sticky breadcrumb, a sticky left section-nav rail and a 728px content
// column. Below 768px it collapses to a single column.
//
// Type scale and spacing follow the measured reference (Inter with optical
// sizing: 18px semibold title, 16px subtitle, 14px medium body at 1.62, tight
// negative tracking). Colours are tokens so the page has a light and a dark
// theme; `html[data-cs-theme="dark"]` is set by CaseTheme (the bottom-right
// day/night dial). Images keep square corners, by rule.
// ---------------------------------------------------------------------------

export const caseStudyCss = minCss(`
.cs{
  --inter: 'Inter Variable', Inter, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
  --body: var(--inter);

  /* light theme */
  --cs-bg: #ffffff;
  --cs-ink: #1a1a1d;                    /* headings and body: soft off-black, never pure black */
  --cs-muted: #6e6e73;                  /* subtitle, back link, meta, captions (neutral grey, AA on white) */
  --cs-line: rgba(26, 26, 29, 0.12);    /* dividers and hairlines */
  --cs-surface: #f5f5f5;                /* placeholder fills */
  --cs-dash: #cfcfcf;                   /* placeholder dashed borders */
  --cs-marker: #b4a4d2;                 /* list bullets */
  --accent: #1a1a1d;
  --divider: var(--cs-line);
  --col: 728px;                         /* the one content column every element shares */

  /* type scale, used on every page: 12 minimum, 16 default, 24 maximum */
  --fs-cap: 12px;     /* minimum: tiny labels, counts, captions */
  --fs-sm: 14px;      /* small: top menu, footer, meta, roles, years */
  --fs-body: 16px;    /* default: body text, names, link labels */
  --fs-lead: 18px;    /* lead: intro lines, quotes, card titles */
  --fs-h2: 20px;      /* section titles */
  --fs-h1: 24px;      /* maximum: page headline */

  /* type tokens */
  --cs-body-size: var(--fs-body);
  --cs-body-lh: 1.62;
  --cs-body-ls: -0.018em;

  background: var(--cs-bg);
  color: var(--cs-ink);
  font-family: var(--inter);
  font-optical-sizing: auto;
  font-feature-settings: "calt", "liga";
  transition: background-color .5s ease, color .5s ease;
}

/* dark theme: pure white at reduced opacity on a neutral near-black (no cream) */
html[data-cs-theme="dark"] .cs{
  --cs-bg: #0f0f11;
  --cs-ink: rgba(255, 255, 255, 0.94);
  --cs-muted: rgba(255, 255, 255, 0.62);
  --cs-line: rgba(255, 255, 255, 0.12);
  --cs-surface: #18181b;
  --cs-dash: rgba(255, 255, 255, 0.22);
  --cs-marker: #8f76c4;
  --accent: #ececec;
  /* site tokens, so the shared footer follows the theme too */
  --c-ground: #0f0f11;
  --c-ink: #ffffff;
  --c-muted: rgba(255, 255, 255, 0.62);
  --c-rule: rgba(255, 255, 255, 0.12);
  --c-blue: #ececec;
}
html[data-cs-theme="dark"], html[data-cs-theme="dark"] body{ background-color:#0f0f11; color-scheme: dark; }
html[data-cs-theme="dark"] .cs-footerwrap footer{ color: rgba(255, 255, 255, 0.62) !important; }

.cs *{ box-sizing:border-box; }
.cs h1, .cs h2, .cs h3, .cs p, .cs li, .cs dd, .cs dt, .cs td, .cs th, .cs figcaption, .cs a, .cs-breadcrumb, .cs-div{
  transition: color .5s ease, background-color .5s ease, border-color .5s ease;
}

/* centered page container + two-column grid (breadcrumb spans both) */
.cs-page{
  max-width:1400px; margin-inline:auto; padding:31px 64px 0;
  display:grid; grid-template-columns:200px minmax(0,1fr); column-gap:80px;
  grid-template-areas:"bc bc" "nav main";
}

/* ---------- back link: icon + "Work", sticky above both columns ---------- */
.cs-breadcrumb{
  grid-area:bc; position:sticky; top:0; z-index:20; background:var(--cs-bg);
  display:flex; align-items:center; min-height:44px; white-space:nowrap; padding:0;
}
.cs-bc-link{
  display:inline-flex; align-items:center; gap:6px; min-height:32px;
  font-family:var(--inter); font-weight:500; font-size:12px; line-height:1.2;
  color:var(--cs-muted); text-decoration:none;
}
.cs-bc-link:hover{ color:var(--cs-ink); }
.cs-bc-link:focus-visible{ outline:2px solid var(--accent); outline-offset:3px; border-radius:3px; }
.cs-bc-icon{ width:15px; height:15px; flex:none; display:block; }

/* ---------- section nav rail: sticky, below the back link ---------- */
.cs-rail{
  grid-area:nav; position:sticky; top:62px; align-self:start; margin-top:46px;
  max-height:calc(100vh - 84px); overflow-y:auto; overflow-x:hidden; scrollbar-width:none; padding-top:6px;
}
.cs-rail::-webkit-scrollbar{ width:0; height:0; }
.cs-rail ul{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:14px; }
.cs-rail a{ display:block; font-family:var(--inter); font-weight:500; font-size:13px; line-height:1.35; letter-spacing:-0.01em; color:var(--cs-muted); text-decoration:none; transition:color .15s; }
.cs-rail a:hover{ color:var(--cs-ink); }
.cs-rail a.active{ color:var(--accent); }
.cs-rail a:focus-visible{ outline:2px solid var(--accent); outline-offset:4px; border-radius:2px; }

/* ---------- content column ---------- */
.cs-content{ grid-area:main; min-width:0; max-width:var(--col); padding-top:52px; }

/* project logo: 40px mark, settles in on load */
.cs-logo{ display:block; height:40px; width:auto; margin:0 0 28px 0; animation:cs-logo-settle 520ms cubic-bezier(0.2, 0.8, 0.2, 1) both; }
.cs-logo.is-wordmark{ height:18px; margin-bottom:28px; }
@keyframes cs-logo-settle{
  0%{ transform:scale(0.87); opacity:0.65; }
  68%{ transform:scale(1.045); opacity:1; }
  100%{ transform:scale(1); opacity:1; }
}

.cs-h1{ margin:0; font-family:var(--inter); font-weight:600; font-size:18px; line-height:1.35; letter-spacing:-0.025em; color:var(--cs-ink); max-width:var(--col); }
.cs-subtitle{ margin:4px 0 0; font-family:var(--inter); font-weight:400; font-size:16px; line-height:1.45; letter-spacing:-0.025em; color:var(--cs-muted); max-width:var(--col); }

/* project details: icon + value rows (labels are read by screen readers) */
.cs-meta{ margin:20px 0 0; display:flex; flex-wrap:wrap; align-items:flex-start; gap:14px 30px; max-width:var(--col); }
.cs-meta + .cs-meta{ margin-top:14px; }
.cs-meta-item{ display:flex; align-items:center; gap:8px; min-width:0; }
.cs-meta-item.scope{ flex:1 1 280px; align-items:flex-start; }
.cs-meta-item dt{ display:flex; flex:none; color:var(--cs-muted); }
.cs-meta-item.scope dt{ padding-top:0; }
.cs-meta-icon{ width:16px; height:16px; display:block; }
.cs-meta-item dd{ margin:0; font-family:var(--inter); font-weight:500; font-size:12px; line-height:1.35; color:var(--cs-muted); }
.cs-sr{ position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }

.cs-div{ height:1px; background:var(--cs-line); border:0; width:100%; max-width:var(--col); margin:64px 0 0; }

/* cover image or video: 64px below the divider, square corners */
.cs-hero{ margin-top:64px; width:100%; max-width:var(--col); height:auto; display:block; border-radius:0; }
.cs img, .cs video{ border-radius:0; }

/* confidentiality notice (NDA pages) */
.cs-notice{ margin-top:40px; max-width:var(--col); }
.cs-notice-head{ display:flex; align-items:center; gap:8px; }
.cs-notice-icon{ width:18px; height:18px; flex:none; display:block; }
.cs-notice-title{ font-family:var(--inter); font-weight:600; font-size:14px; line-height:1.4; letter-spacing:-0.02em; color:var(--cs-ink); }
.cs-notice-body{ margin:8px 0 0; font-family:var(--inter); font-weight:500; font-size:var(--cs-body-size); line-height:var(--cs-body-lh); letter-spacing:var(--cs-body-ls); color:var(--cs-muted); max-width:var(--col); }

/* ---------- sections ---------- */
.cs-sections{ margin-top:64px; }
.cs-section{ scroll-margin-top:72px; }
.cs-section + .cs-section{ margin-top:80px; }
/* section heading: 16px semibold with a 3px accent bar */
.cs-h2{ position:relative; margin:0; padding-left:13px; font-family:var(--inter); font-weight:600; font-size:16px; line-height:1.42; letter-spacing:-0.026em; color:var(--cs-ink); outline:none; }
.cs-h2::before{ content:""; position:absolute; left:0; top:0.1em; width:3px; height:1.22em; border-radius:999px; background:var(--accent); }
.cs-h3{ margin:32px 0 0; font-family:var(--inter); font-weight:600; font-size:14px; line-height:1.4; letter-spacing:-0.02em; color:var(--cs-ink); }

.cs-body{ margin-top:16px; font-family:var(--body); font-weight:500; font-size:var(--cs-body-size); line-height:var(--cs-body-lh); letter-spacing:var(--cs-body-ls); color:var(--cs-ink); max-width:var(--col); }
.cs-h2 + .cs-body{ margin-top:18px; }
.cs-body p{ margin:0; }
.cs-body p + p{ margin-top:16px; }
.cs-body strong, .cs-body b{ font-weight:650; }

/* ---- body lists (markers at the column's left edge) ---- */
.cs-ul, .cs-ol{ margin:16px 0 0; padding-left:0; max-width:var(--col); font-family:var(--body); font-weight:500; font-size:var(--cs-body-size); line-height:var(--cs-body-lh); letter-spacing:var(--cs-body-ls); color:var(--cs-ink); list-style-position:inside; }
.cs-ul{ list-style-type:disc; }
.cs-ol{ list-style-type:decimal; }
.cs-ul li, .cs-ol li{ margin:0; padding-left:0; }
.cs-ul li::marker{ color:var(--cs-marker); }
.cs-ol li::marker{ color:var(--cs-muted); }
.cs-ul li + li, .cs-ol li + li{ margin-top:6px; }
.cs-ul strong, .cs-ul b, .cs-ol strong, .cs-ol b{ font-weight:650; }

/* ---- tables (share the content column) ---- */
.cs-tablewrap{ margin-top:24px; width:100%; max-width:var(--col); overflow-x:auto; }
.cs-table{ width:100%; border-collapse:collapse; font-family:var(--inter); }
.cs-table th{ text-align:left; vertical-align:top; padding:10px 18px 10px 0; font-weight:600; font-size:12px; line-height:1.35; letter-spacing:-0.01em; color:var(--cs-muted); border-bottom:1px solid var(--cs-line); }
.cs-table td{ text-align:left; vertical-align:top; padding:12px 18px 12px 0; font-family:var(--body); font-weight:500; font-size:var(--cs-body-size); line-height:var(--cs-body-lh); letter-spacing:var(--cs-body-ls); color:var(--cs-ink); border-bottom:1px solid var(--cs-line); }
.cs-table td:last-child, .cs-table th:last-child{ padding-right:0; }
.cs-table tbody tr:last-child td{ border-bottom:0; }
.cs-table td strong, .cs-table td b{ font-weight:650; }
.cs-table td:first-child{ font-weight:600; }

/* ---- figures / diagrams (capped at the content column) ---- */
.cs-fig{ margin:28px 0 0; width:100%; max-width:var(--col); }
.cs-fig-btn{ display:block; width:100%; max-width:100%; min-width:0; padding:0; border:1px solid var(--cs-line); border-radius:0; background:#fff; cursor:zoom-in; overflow:hidden; position:relative; }
.cs-fig-btn:hover{ border-color:var(--accent); }
.cs-fig-btn:focus-visible{ outline:2px solid var(--accent); outline-offset:3px; }
.cs-fig-btn img{ display:block; width:100%; max-width:100%; height:auto; }
.cs-fig-zoom{ position:absolute; right:12px; bottom:12px; font-family:var(--inter); font-size:12px; font-weight:500; color:#5b5b5b; background:rgba(255,255,255,0.92); border:1px solid rgba(26,26,29,0.12); border-radius:999px; padding:5px 11px; opacity:0; transition:opacity .15s; pointer-events:none; }
.cs-fig-btn:hover .cs-fig-zoom, .cs-fig-btn:focus-visible .cs-fig-zoom{ opacity:1; }
.cs-fig figcaption{ margin-top:10px; font-family:var(--inter); font-weight:500; font-size:11px; line-height:1.4; letter-spacing:-0.01em; color:var(--cs-muted); }

/* inline demo video */
.cs-video{ display:block; width:100%; max-width:100%; height:auto; border:1px solid var(--cs-line); border-radius:0; background:#000; }

/* pending screen slot (awaiting the real image) */
.cs-fig-pending .cs-fig-pending-box{ display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; min-height:220px; border:1.5px dashed #d8b4b4; background:#fdf6f6; padding:32px 24px; text-align:center; }
.cs-fig-pending-tag{ font-family:var(--inter); font-weight:600; font-size:12px; letter-spacing:0.06em; text-transform:uppercase; color:#b5584f; }
.cs-fig-pending-name{ font-family:var(--inter); font-size:12px; color:#9a9a9a; word-break:break-all; }

/* image placeholders (full column) */
.cs-ph{ margin:28px 0 0; width:100%; max-width:var(--col); min-height:200px; border:1.5px dashed var(--cs-dash); border-radius:0; background:var(--cs-surface); display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:8px; padding:36px 28px; }
.cs-ph-num{ font-family:var(--inter); font-weight:600; font-size:12px; letter-spacing:-0.01em; color:var(--accent); }
.cs-ph-desc{ font-family:var(--inter); font-weight:500; font-size:var(--cs-body-size); line-height:var(--cs-body-lh); color:var(--cs-muted); max-width:560px; }
.cs-ph-name{ font-family:var(--inter); font-size:12px; color:var(--cs-muted); background:var(--cs-bg); border-radius:0; padding:3px 9px; }

/* paired media: two equal items side by side; stack on mobile */
.cs-pair{ margin:28px 0 0; max-width:var(--col); display:grid; grid-template-columns:1fr 1fr; gap:16px; align-items:stretch; }
.cs-pair .cs-ph, .cs-pair .cs-fig{ margin:0; max-width:none; }
.cs-pair .cs-ph{ min-height:150px; padding:28px 18px; }
.cs-pair .cs-fig{ align-self:start; }

/* half-width media with the text beside it */
.cs-halftext{ margin:28px 0 0; max-width:var(--col); display:grid; grid-template-columns:1fr 1fr; gap:24px; align-items:start; }
.cs-halftext .cs-ph, .cs-halftext .cs-fig{ margin:0; max-width:none; }
.cs-halftext .cs-ph{ min-height:180px; }
.cs-halftext-body{ font-family:var(--body); font-weight:500; font-size:var(--cs-body-size); line-height:var(--cs-body-lh); letter-spacing:var(--cs-body-ls); color:var(--cs-ink); }
.cs-halftext-body p{ margin:0; }
.cs-halftext-body p + p{ margin-top:16px; }

/* inline note highlight */
.cs-todo-in{ background:#ffe99a; color:#6b5600; border-radius:3px; padding:0 4px; box-decoration-break:clone; -webkit-box-decoration-break:clone; }

/* stats */
.cs-stats{ margin-top:48px; display:grid; grid-template-columns:repeat(4, 1fr); gap:28px; max-width:var(--col); }
.cs-stat-n{ font-family:var(--inter); font-weight:600; font-size:28px; line-height:1.15; letter-spacing:-0.03em; color:var(--cs-ink); }
.cs-stat-c{ margin-top:6px; font-family:var(--inter); font-weight:500; font-size:12px; line-height:1.35; color:var(--cs-muted); }

/* lightbox */
.cs-lightbox{ position:fixed; inset:0; z-index:100; background:rgba(20,20,22,0.82); display:flex; align-items:center; justify-content:center; padding:32px; }
.cs-lightbox img{ max-width:min(1400px, 95vw); max-height:92vh; width:auto; height:auto; border-radius:0; background:#fff; cursor:default; }
.cs-lightbox-close{ position:fixed; top:18px; right:22px; width:40px; height:40px; border:0; border-radius:999px; background:rgba(255,255,255,0.14); color:#fff; font-size:26px; line-height:1; cursor:pointer; }
.cs-lightbox-close:hover{ background:rgba(255,255,255,0.26); }
.cs-lightbox-close:focus-visible{ outline:2px solid #fff; outline-offset:2px; }

.cs-footerwrap{ max-width:1400px; margin:120px auto 0; border-top:1px solid var(--cs-line); }

/* ---------- phones (<768px): one plain scrollable column ---------- */
@media (max-width:767px){
  .cs-page{ grid-template-columns:minmax(0,1fr); grid-template-areas:"bc" "main"; column-gap:0; padding:0 20px; }
  .cs-breadcrumb{ min-height:48px; margin:0 -20px; padding:0 20px; border-bottom:1px solid var(--cs-line); }
  .cs-rail{ display:none; }
  .cs-content{ padding-top:32px; min-width:0; }
  .cs-logo{ margin-bottom:22px; }
  .cs-subtitle{ font-size:15px; }
  .cs-div{ margin-top:44px; }
  .cs-hero{ margin-top:44px; }
  .cs-notice{ margin-top:32px; }
  .cs-sections{ margin-top:48px; }
  .cs-section{ scroll-margin-top:60px; }
  .cs-section + .cs-section{ margin-top:56px; }
  .cs-pair, .cs-halftext{ grid-template-columns:1fr; }
  .cs-ph{ min-height:160px; padding:28px 20px; }
  .cs-stats{ grid-template-columns:repeat(2, 1fr); gap:24px; row-gap:28px; }
  .cs-footerwrap{ margin-top:72px; }
}
@media (prefers-reduced-motion: reduce){
  .cs *{ scroll-behavior:auto !important; }
  .cs-logo{ animation:none; }
}

/* =====================================================================
   Round 2 to 4 (approved in the previews): reading depth, Learn more,
   diagrams, comments, three themes, contrast, corner scale, top bar.
   ===================================================================== */
/* ---------- Proposed changes (round 2) ---------- */

/* subtitle 2px smaller */
.cs-subtitle{ font-size:14px; }

/* numbered lists instead of bullets */
.cs-ul{ list-style-type:decimal; }
.cs-ul li::marker, .cs-ol li::marker{ color:var(--cs-muted); font-variant-numeric:tabular-nums; }

/* footer: no divider, links 4px smaller */
.cs-footerwrap{ border-top:0; margin-top:96px; }

/* reading depth: blocks hide below their level; revealed blocks ease in */
[data-reading-min][hidden]{ display:none !important; }
.cs-reveal{ animation:cs-reveal 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes cs-reveal{ from{ opacity:0; transform:translateY(8px); } to{ opacity:1; transform:none; } }

/* ---------- reading control card ---------- */
.cs-read{ margin-top:64px; max-width:var(--col); padding:24px; border:0.5px solid color-mix(in srgb, var(--cs-ink) 15%, transparent); border-radius:20px; background:var(--cs-bg); }
.cs-read-eyebrow{ display:flex; align-items:center; gap:6px; margin:0 0 20px; font-weight:600; font-size:11px; line-height:1.2; color:var(--cs-muted); }
.cs-read-eyebrow svg{ width:13px; height:13px; }
.cs-read-top{ display:grid; grid-template-columns:minmax(0,1fr) minmax(280px,0.9fr); align-items:center; gap:36px; }
.cs-read-title{ margin:0; font-weight:600; font-size:16px; line-height:1.35; letter-spacing:-0.025em; color:var(--cs-ink); }
.cs-read-response{ display:flex; align-items:baseline; justify-content:space-between; gap:16px; margin:18px 0 0; font-weight:500; font-size:14px; line-height:1.35; color:var(--cs-ink); }
.cs-read-time{ color:var(--cs-muted); white-space:nowrap; }
.cs-read-slider{ --read-progress:100%; position:relative; height:58px; border:1px solid color-mix(in srgb, var(--cs-ink) 12%, transparent); border-radius:14px; background:color-mix(in srgb, var(--cs-ink) 4%, var(--cs-bg)); touch-action:none; }
.cs-read-selection{ position:absolute; inset:-1px auto -1px -1px; z-index:1; width:calc(var(--read-progress) + 1px); border:1px solid color-mix(in srgb, var(--cs-ink) 34%, transparent); border-radius:14px; background:color-mix(in srgb, var(--cs-bg) 88%, var(--cs-ink)); transition:width 360ms cubic-bezier(0.22, 1, 0.36, 1); }
.cs-read-slider.is-dragging .cs-read-selection{ transition-duration:100ms; }
.cs-read-handle{ position:absolute; top:50%; right:-5px; width:10px; height:26px; border-radius:5px; background:color-mix(in srgb, var(--cs-ink) 76%, transparent); transform:translateY(-50%); }
.cs-read-handle::after{ content:""; position:absolute; top:8px; left:4px; width:1px; height:10px; border-radius:1px; background:color-mix(in srgb, var(--cs-bg) 78%, transparent); }
.cs-read-icons{ position:absolute; inset:0; z-index:2; display:grid; grid-template-columns:repeat(4,1fr); pointer-events:none; }
.cs-read-icons span{ display:grid; place-items:center; color:color-mix(in srgb, var(--cs-muted) 78%, transparent); transition:color 220ms, transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }
.cs-read-icons span.is-included{ color:var(--cs-ink); transform:translateY(-1px); }
.cs-read-icons svg{ width:23px; height:23px; }
.cs-read-slider input{ position:absolute; inset:0; z-index:4; width:100%; height:100%; margin:0; opacity:0; cursor:ew-resize; appearance:none; -webkit-appearance:none; }
.cs-read-slider:focus-within{ outline:2px solid var(--accent); outline-offset:3px; }

/* ---------- "Learn more" cards (expand in place) ---------- */
.cs-more{ margin-top:28px; max-width:var(--col); border:0.5px solid color-mix(in srgb, var(--cs-ink) 15%, transparent); border-radius:20px; background:var(--cs-bg); }
.cs-more-head{ display:flex; align-items:center; justify-content:space-between; gap:20px; width:100%; min-height:44px; padding:24px; border:0; background:transparent; color:var(--cs-ink); font:inherit; font-weight:500; font-size:14px; line-height:1.35; letter-spacing:-0.01em; text-align:left; cursor:pointer; transition:color 220ms, font-size 220ms; }
.cs-more-title{ display:flex; align-items:center; gap:7px; }
.cs-more-title svg{ width:16px; height:16px; flex:none; transition:width 220ms, height 220ms; }
.cs-more-toggle{ position:relative; width:14px; height:14px; flex:none; }
.cs-more-toggle::before, .cs-more-toggle::after{ content:""; position:absolute; top:50%; left:50%; width:10px; height:1px; background:currentColor; transform:translate(-50%,-50%); transition:transform 220ms; }
.cs-more-toggle::after{ transform:translate(-50%,-50%) rotate(90deg); }
.cs-more.is-open .cs-more-head{ color:var(--cs-muted); font-size:11px; font-weight:600; padding-bottom:0; }
.cs-more.is-open .cs-more-title svg{ width:13px; height:13px; }
.cs-more.is-open .cs-more-toggle::after{ transform:translate(-50%,-50%) rotate(0deg); }
.cs-more-head:focus-visible{ outline:2px solid var(--accent); outline-offset:-4px; border-radius:20px; }
.cs-more-panel{ display:grid; grid-template-rows:0fr; transition:grid-template-rows 420ms cubic-bezier(0.22, 1, 0.36, 1); }
.cs-more.is-open .cs-more-panel{ grid-template-rows:1fr; }
.cs-more-inner{ min-height:0; overflow:hidden; padding:0 24px; }
.cs-more.is-open .cs-more-inner{ padding-bottom:24px; }
.cs-more-inner > :first-child{ margin-top:22px; }

/* ---------- diagrams (square frame, by rule) ---------- */
.cs-dg{ --dg-frame:#f5f5f5; --dg-ink:#1a1a1d; --dg-muted:#6e6e73; --dg-shape:#55565c; --dg-line:#b5b5bb; --dg-note:#cdbfe6;
  display:block; padding:28px 20px 20px; background:var(--dg-frame); transition:background-color .5s; }
html[data-cs-theme="dark"] .cs-dg{ --dg-frame:#18181b; --dg-ink:rgba(255,255,255,0.92); --dg-muted:rgba(255,255,255,0.6); --dg-shape:#c4c4ca; --dg-line:rgba(255,255,255,0.3); --dg-note:rgba(167,139,218,0.5); }
.cs-dg svg.dg{ display:block; width:100%; height:auto; overflow:visible; }
.dg text{ font-family:var(--inter); }
.dg .dg-label{ font-weight:600; font-size:11px; letter-spacing:-0.01em; fill:var(--dg-ink); }
.dg .dg-sub{ font-weight:500; font-size:10px; fill:var(--dg-muted); }
.dg .dg-edge{ font-weight:500; font-size:10px; fill:var(--dg-muted); }
.dg .dg-foot{ font-weight:500; font-size:11px; font-style:italic; fill:var(--dg-muted); }
.dg .dg-note-title{ font-weight:600; font-size:10.5px; fill:var(--dg-ink); }
.dg .dg-note-body{ font-weight:500; font-size:10px; fill:var(--dg-muted); }
.dg .dg-shape{ fill:var(--dg-shape); }
.dg .dg-accent{ fill:var(--accent); }
.dg .dg-ring{ fill:none; stroke:var(--dg-shape); stroke-width:1.5; stroke-dasharray:3 3; }
.dg .dg-line{ fill:none; stroke:var(--dg-line); stroke-width:1.2; }
.dg .dg-dash{ stroke-dasharray:4 4; }
.dg .dg-arrow{ fill:var(--dg-line); }
.dg .dg-note{ fill:none; stroke:var(--dg-note); stroke-width:1; stroke-dasharray:4 3; }

/* ---------- comments ---------- */
.cs-comments{ margin-top:120px; max-width:var(--col); }
.cs-comments-head{ margin-bottom:30px; }
.cs-comments-head h2{ display:flex; align-items:center; gap:7px; margin:0; font-weight:600; font-size:14px; line-height:1.2; letter-spacing:-0.02em; color:var(--cs-ink); }
.cs-comments-head h2 svg{ width:17px; height:17px; }
.cs-comments-count{ font-weight:500; color:var(--cs-muted); margin-left:2px; }
.cs-comments-head p{ margin:8px 0 0 24px; font-weight:500; font-size:12px; line-height:1.4; letter-spacing:-0.01em; color:var(--cs-ink); }
.cs-comments-list{ display:grid; gap:20px; }
.cs-comments-empty{ margin:0; padding:18px 0; font-weight:500; font-size:12px; line-height:1.4; color:var(--cs-muted); }
.cs-comment{ display:grid; grid-template-columns:30px minmax(0,1fr); gap:0 12px; animation:cs-reveal 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.cs-comment header{ display:flex; align-items:baseline; gap:8px; font-weight:500; font-size:11px; color:var(--cs-muted); }
.cs-comment time{ color:color-mix(in srgb, var(--cs-muted) 76%, transparent); }
.cs-comment p{ margin:6px 0 0; max-width:90%; font-weight:500; font-size:13px; line-height:1.5; color:var(--cs-ink); overflow-wrap:anywhere; white-space:pre-line; }
.cs-avatar{ display:inline-grid; place-items:center; width:30px; height:30px; border-radius:50%; color:#fff; background:var(--av, #6e7d91); font-weight:700; font-size:10px; letter-spacing:0.02em; flex:none; }
.cs-avatar.is-xs{ width:18px; height:18px; font-size:8px; }
.cs-reply{ margin-top:34px; }
.cs-reply-author{ position:relative; z-index:0; display:flex; align-items:center; gap:8px; width:100%; min-height:58px; margin:0 0 -18px; padding:0 20px 10px; border:0; border-radius:16px 16px 0 0; background:color-mix(in srgb, var(--cs-ink) 8%, var(--cs-bg)); color:var(--cs-ink); font:inherit; text-align:left; cursor:pointer; }
.cs-reply-author strong{ font-weight:500; font-size:11px; }
.cs-reply-author input{ width:min(240px, 60%); padding:4px 0; border:0; border-bottom:1px solid var(--cs-line); background:transparent; color:var(--cs-ink); font:inherit; font-weight:500; font-size:13px; outline:none; }
.cs-reply-author:focus-visible{ outline:2px solid var(--accent); outline-offset:2px; }
.cs-reply-form{ position:relative; z-index:1; display:grid; grid-template-columns:20px minmax(0,1fr) auto; gap:10px; align-items:start; padding:16px 24px; border:0.5px solid color-mix(in srgb, var(--cs-ink) 15%, transparent); border-radius:20px; background:var(--cs-bg); transition:border-color 180ms; }
.cs-reply-form:focus-within{ border-color:color-mix(in srgb, var(--cs-ink) 35%, transparent); }
.cs-reply-form > svg{ width:18px; height:18px; margin-top:2px; color:var(--cs-muted); }
.cs-reply-form textarea{ width:100%; min-height:24px; max-height:180px; padding:0; border:0; outline:0; resize:none; overflow:hidden; background:transparent; color:var(--cs-ink); font:inherit; font-weight:500; font-size:14px; line-height:1.45; }
.cs-reply-form textarea::placeholder{ color:var(--cs-muted); }
.cs-post{ min-height:24px; padding:0 12px; border:0; background:transparent; color:var(--cs-ink); font:inherit; font-weight:500; font-size:12px; line-height:1.45; cursor:pointer; }
.cs-post:disabled{ color:var(--cs-muted); cursor:default; }
.cs-post:focus-visible{ outline:2px solid var(--accent); outline-offset:2px; border-radius:6px; }
.cs-reply-form.is-invalid{ border-color:#b93d32; animation:cs-shake 420ms ease; }
@keyframes cs-shake{ 20%{ transform:translateX(-4px); } 40%{ transform:translateX(4px); } 60%{ transform:translateX(-2px); } 80%{ transform:translateX(2px); } }
.cs-c-error{ margin:10px 0 0 30px; font-weight:500; font-size:12px; line-height:1.45; color:#b93d32; }
html[data-cs-theme="dark"] .cs-c-error{ color:#f08a80; }
.cs-c-note{ margin:10px 0 0 30px; font-weight:500; font-size:12px; line-height:1.45; color:var(--cs-muted); }
.cs-hp{ position:absolute; left:-9999px; width:1px; height:1px; opacity:0; }

@media (max-width:767px){
  .cs-read-top{ grid-template-columns:1fr; gap:26px; }
  .cs-read{ padding:20px; border-radius:18px; }
  .cs-more-head{ padding:20px; }
  .cs-more-inner{ padding:0 20px; }
  .cs-dg{ padding:18px 8px 12px; }
  .cs-reply-form{ grid-template-columns:18px minmax(0,1fr) auto; gap:8px; padding:12px; }
  .cs-comments{ margin-top:80px; }
}
@media (prefers-reduced-motion: reduce){
  .cs-reveal, .cs-comment{ animation:none; }
  .cs-read-selection, .cs-more-panel{ transition:none; }
}

/* ---------- round 3: three themes, Dubai dial, no image borders on dark ---------- */
html[data-cs-theme="warm"] .cs{
  --cs-bg:#f4efe9; --cs-ink:#1f1b16; --cs-muted:#5a5249; --cs-line:rgba(31,27,22,0.13);
  --cs-surface:#ebe4da; --cs-dash:#c9bfb2; --cs-marker:#5a5249; --accent:#1f1b16;
  --c-ground:#f4efe9; --c-ink:#1f1b16; --c-muted:#5a5249; --c-rule:rgba(31,27,22,0.13); --c-blue:#1f1b16;
}
html[data-cs-theme="warm"], html[data-cs-theme="warm"] body{ background-color:#f4efe9; }
html[data-cs-theme="warm"] .cs-dg{ --dg-frame:#ebe4da; --dg-line:#a3988b; --dg-note:#c4b5dd; }
/* images and videos sit straight on the page in warm and dark: no border, no white edge */
html[data-cs-theme="dark"] .cs-fig-btn, html[data-cs-theme="warm"] .cs-fig-btn,
html[data-cs-theme="dark"] .cs-video, html[data-cs-theme="warm"] .cs-video{ border:0; background:transparent; }

/* dial: three stops (Light, Grey, Dark) */
.cs-theme-title{ letter-spacing:-0.04em; }
.cs-theme-dial{ height:125px; }
.cs-theme-handle{ transition:background-color 500ms; }
.cs-theme-stop{ position:absolute; transform:translate(-50%, -50%); font-weight:500; font-size:11px; line-height:1; color:color-mix(in srgb, var(--cs-ink) 50%, transparent); pointer-events:none; transition:color 300ms; }
.cs-theme-stop.is-active{ color:var(--cs-ink); font-weight:600; }
.cs-theme-details p svg{ width:16px; height:16px; flex:none; }

/* ---------- comments: approval before they go public ---------- */
.cs-comment{ animation:none; }
.cs-comment.is-new{ animation:cs-reveal 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.cs-comment header{ flex-wrap:wrap; row-gap:4px; }
.cs-comment.is-mine .cs-avatar, .cs-comment.is-mine p{ opacity:0.62; }
.cs-c-tag{ align-self:center; display:inline-flex; align-items:center; height:18px; padding:0 7px; border-radius:999px; font-weight:500; font-size:10.5px; letter-spacing:0; color:var(--cs-muted); background:color-mix(in srgb, var(--cs-ink) 6%, transparent); }
.cs-c-tag.is-author{ color:var(--accent); background:color-mix(in srgb, var(--accent) 13%, transparent); }
.cs-c-actions{ display:flex; align-items:center; gap:6px; margin-top:10px; }
.cs-c-act{ appearance:none; border:0; height:26px; padding:0 11px; border-radius:8px; font:inherit; font-weight:500; font-size:12px; line-height:1; cursor:pointer; color:var(--cs-ink); background:color-mix(in srgb, var(--cs-ink) 6%, transparent); transition:background-color 160ms, color 160ms, transform 120ms; }
.cs-c-act:hover{ background:color-mix(in srgb, var(--cs-ink) 11%, transparent); }
.cs-c-act:active{ transform:scale(0.97); }
.cs-c-act:focus-visible, .cs-pv button:focus-visible{ outline:2px solid var(--accent); outline-offset:2px; }
.cs-c-act.is-keep{ color:var(--cs-bg); background:var(--cs-ink); }
.cs-c-act.is-keep:hover{ background:color-mix(in srgb, var(--cs-ink) 84%, var(--cs-bg)); }
.cs-c-act.is-quiet{ color:var(--cs-muted); background:transparent; }
.cs-c-act.is-quiet:hover{ color:var(--cs-ink); background:color-mix(in srgb, var(--cs-ink) 6%, transparent); }
.cs-c-act.is-danger{ color:#fff; background:#c8372d; }
.cs-c-act.is-danger:hover{ background:#b02e25; }
.cs-c-ask{ margin-right:4px; font-weight:500; font-size:12px; color:var(--cs-ink); }
.cs-owner{ display:flex; align-items:center; gap:8px; margin:0 0 18px; padding:7px 12px 7px 7px; border-radius:12px; font-weight:500; font-size:12px; color:var(--cs-ink); background:color-mix(in srgb, var(--cs-ink) 4%, transparent); }
.cs-owner[hidden]{ display:none; }
.cs-owner-wait{ margin-left:auto; color:var(--cs-muted); }
.cs-owner-wait.has-waiting{ color:var(--accent); }
.cs-reply-author:disabled{ cursor:default; }
.cs-pv{ display:flex; align-items:center; gap:4px; width:max-content; max-width:100%; margin:0 0 22px; padding:4px 12px 4px 4px; border:1px dashed var(--cs-dash); border-radius:12px; font-weight:500; font-size:11px; color:var(--cs-muted); }
.cs-pv-label{ padding:0 6px 0 8px; }
.cs-pv button{ appearance:none; border:0; height:24px; padding:0 10px; border-radius:8px; font:inherit; font-size:12px; cursor:pointer; color:var(--cs-muted); background:transparent; transition:background-color 160ms, color 160ms; }
.cs-pv button[aria-pressed="true"]{ color:var(--cs-bg); background:var(--cs-ink); }
.cs-pv-note{ margin-left:8px; }
@media (prefers-reduced-motion: reduce){ .cs-comment.is-new{ animation:none; } }
.cs-c-actions > .cs-c-act.is-quiet:first-child{ margin-left:-11px; }

/* ---------- contrast: every text colour at least 4.5:1 (WCAG AA) ---------- */
.cs{ --cs-muted:#646469; }                       /* light: 5.9:1 on white (was 5.1:1) */
.cs-comment time{ color:var(--cs-muted); }        /* was muted at 76%, 3.2:1 */
.cs-theme-stop{ color:var(--cs-muted); }          /* was ink at 50%, 3.3:1 */
.cs-theme-stop.is-active{ color:var(--cs-ink); }
.cs-c-tag.is-author{ color:color-mix(in srgb, var(--accent) 88%, var(--cs-ink)); }
html[data-cs-theme="warm"] .cs-footerwrap footer{ color:#5a5249 !important; }   /* 6.7:1 on the warm page */
/* diagrams: secondary text at 4.5:1 or more, sticky-note text in full ink */
.cs-dg{ --dg-muted:#5f5f64; }                                        /* 5.8:1 on the light frame */
html[data-cs-theme="warm"] .cs-dg{ --dg-ink:#1f1b16; --dg-muted:#5a5249; --dg-shape:#4a433b; }   /* 6.1:1 on the warm frame */
html[data-cs-theme="dark"] .cs-dg{ --dg-muted:rgba(255,255,255,0.62); }
.dg .dg-note-body{ fill:var(--dg-ink); }

/* ---------- one corner scale for the whole site ----------
   0     images, covers, videos, diagrams (never rounded)
   6px   tags (Author, Waiting for approval)
   8px   every control: buttons, tabs, links, menu items, the theme switch's knob, logo tiles
   12px  a group that holds controls: the theme switch, the signed-in bar, the bottom-bar items
   20px  cards and boxes: reading depth, Learn more, the comment box, the phone bottom bar
   32px  the floating theme panel
   circles stay round (photos, avatars, the dial handle)                                   */
.cs{ --r-tag:6px; --r-control:8px; --r-group:12px; --r-card:20px; --r-panel:32px; }
.cs-c-tag{ border-radius:var(--r-tag); }
.cs-c-act, .cs-pv button, .h-nav a, .h-link, .h-logo{ border-radius:var(--r-control); }
.cs-owner, .cs-pv{ border-radius:var(--r-group); }
.cs-read, .cs-more, .cs-reply-form{ border-radius:var(--r-card); }
.cs-reply-author{ border-radius:var(--r-card) var(--r-card) 0 0; }
.cs-read-slider, .cs-read-selection{ border-radius:var(--r-group); }
.cs-theme-panel{ border-radius:var(--r-panel); }

/* ---------- the top bar: back link or Dubai time, the same on every page ---------- */
.cs-breadcrumb{ justify-content:space-between; gap:16px; }
.cs-breadcrumb{ border-bottom:0 !important; }   /* no line under the top bar on any page */


/* the VMware wordmark turns white on Dark */
/* logos sit on the page with no tile in every theme; a dark-lettered logo swaps to its light-lettered version on Dark */
.cs-logo-night{ display:none; }
html[data-cs-theme="dark"] .cs-logo-day{ display:none; }
html[data-cs-theme="dark"] .cs-logo-night{ display:block; }
html[data-cs-theme="dark"] .cs-logo.is-wordmark{ filter:brightness(0) invert(1); opacity:0.92; }

/* diagram lanes and boxes (Shan 2.0 reply flow); square, by rule */
.cs-dg{ --dg-box:#ffffff; }
html[data-cs-theme="warm"] .cs-dg{ --dg-box:#f8f4ef; }
html[data-cs-theme="dark"] .cs-dg{ --dg-box:#222226; }
.dg .dg-lane{ fill:none; stroke:var(--dg-line); stroke-width:1; }
.dg .dg-lane-title{ font-weight:600; font-size:11px; letter-spacing:-0.01em; fill:var(--dg-muted); }
.dg .dg-box{ fill:var(--dg-box); stroke:var(--dg-line); stroke-width:1; }
.dg .dg-box-key{ stroke:var(--accent); stroke-width:1.5; fill:color-mix(in srgb, var(--accent) 8%, var(--dg-box)); }
.dg .dg-box-dash{ fill:none; stroke-dasharray:4 3; }

/* black and grey only: section headings carry no coloured bar */
.cs-h2{ padding-left:0; }
.cs-h2::before{ content:none; display:none; }

/* =====================================================================
   One type scale across the site (12 / 14 / 16 / 18 / 20 / 24), Inter only
   ===================================================================== */
@media (max-width: 599px){
  .cs{ --fs-lead:16px; --fs-h2:18px; --fs-h1:22px; }
}
.cs .cs-bc-link, .cs .h-place{ font-size:var(--fs-sm); }
.cs .cs-bc-icon, .cs .h-place svg{ width:16px; height:16px; }
.cs .cs-rail a{ font-size:var(--fs-sm); }
.cs .cs-h1{ font-size:var(--fs-h1); line-height:1.3; letter-spacing:-0.028em; }
.cs .cs-subtitle{ margin-top:6px; font-size:var(--fs-lead); line-height:1.5; letter-spacing:-0.02em; }
.cs .cs-meta-item dd{ font-size:var(--fs-sm); }
.cs .cs-h2{ font-size:var(--fs-h2); line-height:1.35; letter-spacing:-0.025em; }
.cs .cs-h3{ font-size:var(--fs-body); }
.cs .cs-notice-title{ font-size:var(--fs-body); }
.cs .cs-table th{ font-size:var(--fs-sm); }
.cs .cs-fig figcaption{ font-size:var(--fs-cap); }
.cs .cs-stat-n{ font-size:var(--fs-h1); }
.cs .cs-stat-c{ font-size:var(--fs-cap); }
.cs .cs-read-eyebrow{ font-size:var(--fs-cap); }
.cs .cs-read-title{ font-size:var(--fs-body); }
.cs .cs-read-response{ font-size:var(--fs-sm); }
.cs .cs-more-head{ font-size:var(--fs-body); }
.cs .cs-more.is-open .cs-more-head{ font-size:var(--fs-cap); }
.cs .cs-comments-head h2{ font-size:var(--fs-body); }
.cs .cs-comments-head p, .cs .cs-comments-empty, .cs .cs-c-error, .cs .cs-c-note{ font-size:var(--fs-sm); }
.cs .cs-comment header, .cs .cs-reply-author strong, .cs .cs-c-tag{ font-size:var(--fs-cap); }
.cs .cs-comment p{ font-size:var(--fs-sm); }
.cs .cs-ph-num, .cs .cs-ph-name, .cs .cs-fig-zoom{ font-size:var(--fs-cap); }
.cs .cs-theme-stop{ font-size:var(--fs-cap); }
/* footer text in the same grey as the top menu, in every theme */
html[data-cs-theme] .cs .cs-footerwrap footer{ color:var(--cs-muted) !important; }

/* =====================================================================
   Figma notes of 1 Dec 2026: the gaps marked in yellow, no divider lines,
   one details row, purple section chips, a quiet image hover, and the
   first-load rise from the first portfolio
   ===================================================================== */
/* top bar: 52px above the "Work" text at rest and while it sticks; the page
   scrolls under a short fade instead of a hard edge */
.cs-page{ padding-top:0; }
.cs-breadcrumb{ min-height:92px; padding:40px 0 12px; align-items:center;
  background:linear-gradient(180deg, var(--cs-bg) 0%, var(--cs-bg) 78%, color-mix(in srgb, var(--cs-bg) 0%, transparent) 100%); }
.cs-rail{ top:110px; max-height:calc(100vh - 130px); }
.cs-section{ scroll-margin-top:112px; }

/* project details: one row that wraps at the column's edge, even gaps, no stretching */
.cs-meta{ margin-top:24px; gap:12px 28px; }
.cs-meta + .cs-meta{ margin-top:12px; }
.cs-meta-item, .cs-meta-item.scope{ flex:0 1 auto; align-items:flex-start; max-width:100%; }
.cs-meta-item dt{ height:20px; align-items:center; }
.cs .cs-meta-item dd{ line-height:20px; }

/* no divider after the details: the cover starts 96px below them */
.cs-content > .cs-meta + *{ margin-top:96px; }

/* section headings: a 3px purple chip on the left that rises in as the heading scrolls into view */
.cs{ --cs-chip:#7a5ab2; }
html[data-cs-theme="dark"] .cs{ --cs-chip:#a78bda; }
.cs-section .cs-h2{ position:relative; padding-left:13px; }
.cs-section .cs-h2::before{ content:""; display:block; position:absolute; left:0; top:0.18em; bottom:0.18em; width:3px; height:auto; border-radius:999px; background:var(--cs-chip); transform-origin:center bottom; }
@keyframes cs-chip-rise{ from{ transform:scaleY(0); opacity:0.65; } to{ transform:scaleY(1); opacity:1; } }
html.cs-chip-ready .cs-section .cs-h2::before{ transform:scaleY(0); opacity:0.65; }
html.cs-chip-ready .cs-section .cs-h2.is-drawn::before{ animation:cs-chip-rise 720ms cubic-bezier(0.22, 0.8, 0.25, 1) both; }
/* where the heading (or the block around it) fades in on scroll, the line waits
   until the heading has appeared, then rises: the same as on the case studies */
html.cs-chip-ready.sr-on .cs-section .cs-h2.sr-in.is-drawn::before, html.cs-chip-ready.sr-on .cs-section .sr-in .cs-h2.is-drawn::before{ animation-delay:calc(var(--sr-d, 0ms) + 420ms); }
html.cs-chip-ready.sr-on .cs-section .cs-h2.sr-done.is-drawn::before, html.cs-chip-ready.sr-on .cs-section .sr-done .cs-h2.is-drawn::before{ animation-delay:0ms; }

/* images: the magnifier cursor is the only hover cue (no dark border, no "Click to enlarge" label) */
.cs-fig-btn:hover{ border-color:var(--cs-line); }
.cs-fig-zoom{ display:none; }

/* the intro and every later block now arrive on scroll (lib/reveal.ts); the keyframes stay for other uses */
@keyframes cs-rise{ from{ opacity:0; transform:translateY(26px); } to{ opacity:1; transform:none; } }
@keyframes cs-fade{ from{ opacity:0; } to{ opacity:1; } }

@media (max-width:767px){
  .cs-breadcrumb{ min-height:64px; padding:12px 20px 12px; }
  .cs-content > .cs-meta + *{ margin-top:64px; }
  .cs-section{ scroll-margin-top:80px; }
}
@media (prefers-reduced-motion: reduce){
  html.cs-chip-ready .cs-section .cs-h2::before{ transform:none; opacity:1; animation:none; }
}

/* rail groups (long case studies such as Orbit): a small label above each group's first section */
.cs-rail li.cs-rail-group{ margin-top:14px; font-family:var(--inter); font-weight:500; font-size:var(--fs-cap); line-height:1.4; color:var(--cs-muted); opacity:0.8; }
.cs-rail li.cs-rail-group:first-child{ margin-top:0; }

/* reading depth: a lighter overlay (option A, lighter grey): the track is the page colour, the chosen part a light grey */
.cs-read-slider{ background:var(--cs-bg); border-color:color-mix(in srgb, var(--cs-ink) 12%, transparent); }
.cs-read-selection{ background:color-mix(in srgb, var(--cs-ink) 6%, var(--cs-bg)); border-color:color-mix(in srgb, var(--cs-ink) 16%, transparent); }
.cs-read-handle{ background:color-mix(in srgb, var(--cs-ink) 34%, transparent); }

/* violet for what is selected or emphasised (Dec 2026): the rail's current section and the key
   shapes in the drawn diagrams (e.g. "Customer calls" in the CLM routing flow) */
.cs-rail a.active, .cs .cs-rail a.active{ color:var(--cs-chip); }
.dg .dg-accent{ fill:var(--cs-chip); }
.dg .dg-box-key{ stroke:var(--cs-chip); fill:color-mix(in srgb, var(--cs-chip) 8%, var(--dg-box)); }

/* reading depth as four labelled choices (6 Dec 2026): opens at the Executive summary */
.cs-read-title{ margin:0; }
.cs-read-opts{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:8px; min-width:0; margin:18px 0 0; padding:0; border:0; }
.cs-read-opt{ position:relative; display:flex; flex-direction:column; justify-content:space-between; gap:6px; min-height:72px; padding:12px 14px; border:1px solid color-mix(in srgb, var(--cs-ink) 12%, transparent); border-radius:var(--r-group); background:var(--cs-bg); cursor:pointer; transition:border-color 160ms, background-color 160ms; }
.cs-read-opt:hover{ border-color:color-mix(in srgb, var(--cs-ink) 30%, transparent); }
.cs-read-opt input{ position:absolute; inset:0; width:100%; height:100%; margin:0; opacity:0; cursor:pointer; }
.cs-read-opt-label{ font-family:var(--inter); font-weight:600; font-size:var(--fs-sm); line-height:1.3; letter-spacing:-0.01em; color:var(--cs-ink); }
.cs-read-opt-time{ font-family:var(--inter); font-weight:500; font-size:var(--fs-cap); line-height:1.3; color:var(--cs-muted); }
.cs-read-opt.is-on{ border-color:var(--cs-chip); background:color-mix(in srgb, var(--cs-chip) 7%, var(--cs-bg)); }
.cs-read-opt.is-on .cs-read-opt-time{ color:var(--cs-chip); }
.cs-read-opt:has(input:focus-visible){ outline:2px solid var(--accent); outline-offset:2px; }
.cs-read-response{ display:block; margin:14px 0 0; font-weight:500; font-size:var(--fs-sm); line-height:1.4; color:var(--cs-muted); }
@media (max-width:767px){
  .cs-read-opts{ grid-template-columns:repeat(2, minmax(0,1fr)); }
}
@media (prefers-reduced-motion: reduce){ .cs-read-opt{ transition:none; } }

/* figures row inside a section (VMware overview), and a closing note in muted type */
.cs-section .cs-stats-in{ margin-top:32px; }
.cs-endnote{ max-width:var(--col); margin:40px 0 0; padding-top:20px; border-top:1px solid color-mix(in srgb, var(--cs-ink) 10%, transparent); font-family:var(--inter); font-style:italic; font-size:var(--fs-sm); line-height:1.55; color:var(--cs-muted); }
`);
