/**
 * Strips comments and extra whitespace from a stylesheet string before it is
 * put in the page, so the page source carries no design notes and is harder
 * to read and reuse.
 */
export function minCss(css: string) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{};,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}
