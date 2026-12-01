// Writing page styles, layered on the case-study system and the home page
// styles: same tokens, type scale, gutters, top bar and themes.

import { minCss } from "@/lib/min-css";

export const writingCss = minCss(`
.cs-writing .cs-content{ padding-top:56px; }
.wr-head{ max-width:720px; }
.wr-head .cs-subtitle{ max-width:640px; }
.cs-writing .wr-sec{ margin-top:80px; }
.wr-sec .cs-h2{ margin:0; }

/* topic filter: quiet chips, the chosen one in ink */
.wr-filter{ display:flex; flex-wrap:wrap; gap:6px; margin-top:20px; }
.wr-chip{ appearance:none; display:inline-flex; align-items:center; gap:8px; height:34px; padding:0 12px; border:0; border-radius:var(--r-control, 8px); background:color-mix(in srgb, var(--cs-ink) 6%, transparent); font:inherit; font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); color:var(--cs-muted); cursor:pointer; transition:background-color 160ms, color 160ms; }
.wr-chip:hover{ color:var(--cs-ink); }
.wr-chip[aria-pressed="true"]{ background:var(--cs-ink); color:var(--cs-bg); }
.wr-chip:focus-visible{ outline:2px solid var(--cs-chip); outline-offset:2px; }
.wr-count{ font-size:var(--fs-cap); font-variant-numeric:tabular-nums; opacity:0.7; }

/* article rows: title and topic, year, where it is published */
.wr-list{ margin:16px 0 0; padding:0; list-style:none; }
.wr-row{ display:grid; grid-template-columns:minmax(0,1fr) 64px 112px; align-items:center; gap:16px; padding:18px 0; border-bottom:1px solid var(--cs-line); color:inherit; text-decoration:none; }
.wr-list > li:last-child .wr-row{ border-bottom:0; }
.wr-main{ display:flex; flex-direction:column; gap:4px; min-width:0; }
.wr-title{ font-family:var(--inter); font-weight:500; font-size:var(--fs-body); line-height:1.4; letter-spacing:-0.02em; color:var(--cs-ink); transition:color 160ms; }
.wr-topic, .wr-year{ font-family:var(--inter); font-weight:500; font-size:var(--fs-sm); line-height:1.4; color:var(--cs-muted); }
.wr-year{ font-variant-numeric:tabular-nums; text-align:right; }
.wr-src{ justify-self:end; display:inline-flex; align-items:center; gap:6px; height:28px; padding:0 10px; border-radius:8px; background:color-mix(in srgb, var(--cs-ink) 6%, transparent); font-family:var(--inter); font-weight:500; font-size:var(--fs-cap); color:var(--cs-muted); white-space:nowrap; transition:background-color 160ms, color 160ms; }
.wr-src svg{ transition:transform 260ms cubic-bezier(0.22, 1, 0.36, 1); }
a.wr-row:hover .wr-title{ color:var(--cs-chip); }
a.wr-row:hover .wr-src{ background:var(--cs-ink); color:var(--cs-bg); }
a.wr-row:hover .wr-src svg{ transform:translate(2px, -2px); }
a.wr-row:focus-visible{ outline:2px solid var(--cs-chip); outline-offset:4px; border-radius:4px; }

/* ---------- Scribbles ---------- */
.sc-lead{ max-width:640px; margin:8px 0 0; font-family:var(--inter); font-weight:400; font-size:var(--fs-lead); line-height:1.5; letter-spacing:-0.02em; color:var(--cs-muted); }
.sc-item{ margin:0; min-width:0; }
.sc-img{ display:block; overflow:hidden; background:var(--cs-surface); }
.cs .sc-img img{ display:block; width:100%; height:100%; object-fit:cover; border-radius:0; }
.sc-item.is-tall .sc-img{ aspect-ratio:3 / 4; }
.sc-item.is-long .sc-img{ aspect-ratio:2 / 3; }
.sc-item.is-square .sc-img{ aspect-ratio:1 / 1; }
.sc-item.is-wide .sc-img{ aspect-ratio:4 / 3; }
.sc-cap{ display:flex; flex-direction:column; gap:2px; margin-top:10px; font-family:var(--inter); font-weight:500; }
.sc-meta{ font-size:var(--fs-cap); line-height:1.4; color:var(--cs-muted); }
.sc-title{ font-size:var(--fs-sm); line-height:1.4; letter-spacing:-0.012em; color:var(--cs-ink); }
/* the strip: one row of mixed heights on a shared baseline that drifts slowly
   to the left; pointing at it stops it */
.sc .sc-strip{ position:relative; margin-top:32px; overflow:hidden; -webkit-mask-image:linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); mask-image:linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.sc .sc-track{ --sc-gap:24px; display:flex; align-items:flex-end; gap:var(--sc-gap); width:max-content; padding:4px 0; animation:sc-drift 70s linear infinite; }
.sc .sc-strip:hover .sc-track, .sc .sc-strip:focus-within .sc-track{ animation-play-state:paused; }
.sc .sc-item{ flex:none; }
.sc .sc-item.is-tall{ width:240px; }
.sc .sc-item.is-long{ width:208px; }
.sc .sc-item.is-square{ width:260px; }
.sc .sc-item.is-wide{ width:360px; }
@keyframes sc-drift{ from{ transform:translateX(0); } to{ transform:translateX(calc(-50% - var(--sc-gap) / 2)); } }

@media (max-width: 767px){
  .cs-writing .cs-content{ padding-top:24px; }
  .cs-writing .wr-sec{ margin-top:56px; }
  .wr-row{ grid-template-columns:minmax(0,1fr) auto; }
  .wr-row .wr-year{ display:none; }
  .sc .sc-item.is-tall{ width:170px; }
  .sc .sc-item.is-long{ width:148px; }
  .sc .sc-item.is-square{ width:184px; }
  .sc .sc-item.is-wide{ width:250px; }
  .sc .sc-track{ --sc-gap:16px; animation-duration:55s; }
}
@media (prefers-reduced-motion: reduce){
  .sc .sc-strip{ overflow-x:auto; -webkit-mask-image:none; mask-image:none; }
  .sc .sc-track{ animation:none; }
  .sc .sc-item[aria-hidden="true"]{ display:none; }
}
`);
