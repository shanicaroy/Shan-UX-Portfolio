/**
 * Reading depth on case studies opens at the Executive summary for people, and
 * at the full case study for crawlers and AI screeners, so they read every word.
 *
 * The server sends the full case study (nothing carries the `hidden` attribute,
 * so text-only readers get all of it). For people, READ_PRE_SCRIPT runs before
 * the sections are drawn and hides everything above the summary with CSS until
 * the page takes over and applies the summary level itself.
 */

/** Same list of automated readers as the scroll reveal (lib/reveal.ts). */
const READER_BOTS = /bot|crawl|spider|slurp|headless|lighthouse|preview|scrap|python|curl|wget|gpt|claude|anthropic|perplexity|openai/i;

export function isReaderBot(): boolean {
  try {
    return Boolean(navigator.webdriver) || READER_BOTS.test(navigator.userAgent);
  } catch {
    return false;
  }
}

/** Added to <html> before paint for people; removed once the page applies the summary (or after 6s as a fallback). */
export const READ_PRE_CLASS = "rd-pre";

export const READ_PRE_SCRIPT =
  "try{var n=navigator,a=" +
  READER_BOTS.toString() +
  ";if(!n.webdriver&&!a.test(n.userAgent)){var d=document.documentElement;d.classList.add('" +
  READ_PRE_CLASS +
  "');setTimeout(function(){d.classList.remove('" +
  READ_PRE_CLASS +
  "')},6000)}}catch(e){}";

/** While the pre-paint class is on, only the summary shows (same rule the page applies once running). */
export const READ_PRE_CSS =
  `html.${READ_PRE_CLASS} .cs-sections [data-reading-min]:not([data-reading-min="1"]),` +
  `html.${READ_PRE_CLASS} .cs-rail li[data-reading-min]:not([data-reading-min="1"]){display:none !important}`;
