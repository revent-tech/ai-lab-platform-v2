import type { EventName, LandingEvents } from "./events.ts";

type PageEvent = { [N in EventName]: [N, LandingEvents[N]] }[EventName];

/** The event for opening a page, from its path in either language. */
export function pageEvent(pathname: string): PageEvent | null {
  const path = pathname.replace(/^\/ar(?=\/|$)/, "").replace(/\/+$/, "");
  if (path === "/pricing") return ["pricing_viewed", {}];
  const agent = path.match(/^\/agents\/([^/]+)$/)?.[1];
  return agent ? ["agent_viewed", { agent }] : null;
}

/** Which call to action a link is, or `null` for an ordinary link. */
export function ctaName(href: string, appUrl: string): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.origin === new URL(appUrl).origin) {
    if (url.pathname === "/signup") return "signup";
    if (url.pathname === "/login") return "login";
  }
  if (url.hostname === "calendly.com") return "book_call";
  if (url.hostname === "wa.me") return "whatsapp";
  return null;
}
