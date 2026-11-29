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

export const caseStudyCss = `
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
  --accent: #7a5ab2;
  --divider: var(--cs-line);
  --col: 728px;                         /* the one content column every element shares */

  /* type tokens */
  --cs-body-size: 14px;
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
  --accent: #a78bda;
  /* site tokens, so the shared footer follows the theme too */
  --c-ground: #0f0f11;
  --c-ink: #ffffff;
  --c-muted: rgba(255, 255, 255, 0.62);
  --c-rule: rgba(255, 255, 255, 0.12);
  --c-blue: #a78bda;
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
`;
