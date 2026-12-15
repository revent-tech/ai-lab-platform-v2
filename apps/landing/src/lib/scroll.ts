import type { MouseEvent } from "react";

/**
 * Logo click on the home page: scroll to the top without leaving a `#top` hash in the URL.
 * Modified clicks (new tab, new window) still follow the link to the home page.
 */
export function scrollToTop(e: MouseEvent<HTMLAnchorElement>) {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  // From another page, follow the link to the home page.
  if (e.currentTarget.pathname !== location.pathname) return;
  e.preventDefault();
  // Drop any section hash, such as #agents, so the URL is the plain page again.
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  // Uses the stylesheet's smooth scroll, which is off for reduced motion.
  window.scrollTo({ top: 0 });
}
