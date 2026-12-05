/**
 * Scroll reveal (Dec 2026): blocks fade and slide up (22px) as they scroll
 * into view, one after another, instead of everything animating once on
 * load. The first screen reveals on load the same way.
 *
 * REVEAL_SELECTOR names the blocks on every page; new pages can mark any
 * block with data-reveal instead. A block marked .sr-skip doesn't fade as a
 * whole, because its own items arrive one by one. An inline script in the root layout adds
 * html.sr-ready before the first paint (so nothing flashes), and startReveal
 * adds html.sr-on and reveals each block as it arrives. If the script never
 * runs, sr-ready is taken off again after 2.5s and everything simply shows.
 */
export const REVEAL_SELECTOR = [
  // home
  ".h-intro > *",
  ".h-xp > h2",
  ".h-exp > li",
  ".h-work > .cs-h2",
  ".h-tabs",
  ".h-card",
  ".tm-head",
  ".tm-stage",
  // case studies: the intro blocks, the rail, and every block in a section
  ".cs:not(.cs-home) .cs-content > :not(.cs-logo):not(.cs-sections):not(.orbit)",
  ".cs-rail",
  ".cs-section > :not(.sr-skip)",
  ".orbit .cs-part > :not(.cs-sec):not(.cmp)",
  ".orbit .cs-sec > *",
  ".orbit .cmp > *",
  // every page
  ".cs-footerwrap > footer",
  "[data-reveal]",
].join(", ");

/** The inline script for <head>: hides the blocks before the first paint. */
// Automated browsers (search crawlers, AI screeners, link previews, headless
// screenshot tools) get every block shown at once: they often read or capture
// the page without scrolling, and would otherwise see empty space.
export const REVEAL_HEAD_SCRIPT =
  "try{var n=navigator,a=/bot|crawl|spider|slurp|headless|lighthouse|preview|scrap|python|curl|wget|gpt|claude|anthropic|perplexity|openai/i;if(!n.webdriver&&!a.test(n.userAgent)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('sr-ready');setTimeout(function(){if(!d.classList.contains('sr-on'))d.classList.remove('sr-ready')},2500)}}catch(e){}";

export function startReveal(): () => void {
  const root = document.documentElement;
  if (!root.classList.contains("sr-ready") || !("IntersectionObserver" in window)) {
    root.classList.remove("sr-ready");
    return () => {};
  }
  root.classList.add("sr-on");
  // printing or saving as PDF shows every block, scrolled to or not
  const showAll = () => root.classList.remove("sr-ready");
  window.addEventListener("beforeprint", showAll);
  const done = new WeakSet<Element>();
  const timers: number[] = [];
  const io = new IntersectionObserver(
    (entries) => {
      // blocks that arrive together come in one after another, top to bottom
      const arriving = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
      arriving.forEach((e, i) => {
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.style.setProperty("--sr-d", `${Math.min(i * 80, 480)}ms`);
        el.classList.add("sr-in");
        // once it has arrived, hand the element its own transitions back
        timers.push(window.setTimeout(() => el.classList.add("sr-done"), 1300 + Math.min(i * 80, 480)));
      });
    },
    { rootMargin: "0px 0px -6% 0px", threshold: 0.08 }
  );
  const scan = () => {
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (done.has(el)) return;
      done.add(el);
      io.observe(el);
    });
  };
  scan();
  // content that appears later (tabs, reading depth, client navigation)
  let queued = 0;
  const mo = new MutationObserver((list) => {
    // only when elements were added (the clock's ticking text is ignored)
    if (queued || !list.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1))) return;
    queued = window.requestAnimationFrame(() => {
      queued = 0;
      scan();
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
  return () => {
    window.removeEventListener("beforeprint", showAll);
    io.disconnect();
    mo.disconnect();
    if (queued) window.cancelAnimationFrame(queued);
    timers.forEach((t) => window.clearTimeout(t));
  };
}
