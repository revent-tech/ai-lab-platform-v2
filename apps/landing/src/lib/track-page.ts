import { track } from "./events.ts";
import { ctaName, pageEvent } from "./page-events.ts";

/** Reports the page itself, then clicks, videos and forms as the visitor gets to them. */
export function trackPage(appUrl: string) {
  const opened = pageEvent(location.pathname);
  if (opened) track(...(opened as ["agent_viewed", { agent: string }]));

  document.addEventListener(
    "click",
    (e) => {
      const link =
        e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      const cta = link && ctaName(link.href, appUrl);
      if (!cta) return;
      const part = link.closest("header, footer, section[id], div[id]");
      const location = part?.matches("header, footer") ? part.localName : part?.id;
      track("cta_clicked", { cta, location: location || "page" });
    },
    { capture: true },
  );

  const seen = new Set<string>();
  const once = (key: string, report: () => void) => {
    if (seen.has(key)) return;
    seen.add(key);
    report();
  };
  // Media events do not bubble, so this listens on the way down.
  document.addEventListener(
    "play",
    (e) => {
      const video = (e.target as HTMLElement).dataset.track;
      if (video) once(`video:${video}`, () => track("tour_played", { video }));
    },
    { capture: true },
  );
  document.addEventListener("focusin", (e) => {
    const form = (e.target as HTMLElement).closest<HTMLElement>("form[data-track]")?.dataset.track;
    if (form) once(`form:${form}`, () => track("form_started", { form }));
  });
}
