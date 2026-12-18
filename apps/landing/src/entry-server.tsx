import { renderToString } from "react-dom/server";
import { IntlProvider } from "use-intl";
import App from "./App";
import { GuidePage } from "./GuidePage";
import { LegalPage } from "./LegalPage";
import { NotFoundPage } from "./NotFoundPage";
import { PricingPage } from "./PricingPage";
import { SecurityPage } from "./SecurityPage";
import ar from "./locales/ar.json";
import en from "./locales/en.json";
import { isGuide } from "./lib/guides";
import { PathProvider } from "./lib/path";
import type { Locale } from "./i18n";

/** The page at a URL path, such as "/ar/agents/ceo-brain/" or "/404.html". */
function pageAt(path: string) {
  switch (path) {
    case "/":
      return <App />;
    case "/pricing":
      return <PricingPage />;
    case "/privacy":
    case "/terms":
      return <LegalPage slug={path.slice(1) as "privacy" | "terms"} />;
    case "/security":
      return <SecurityPage />;
    case "/404.html":
      return <NotFoundPage />;
  }
  const slug = path.match(/^\/agents\/([^/]+)$/)?.[1];
  if (slug && isGuide(slug)) return <GuidePage slug={slug} />;
  throw new Error(`No page renders at ${path}: add it to pageAt in src/entry-server.tsx`);
}

/**
 * The HTML for a page, as its client entry would draw it. Used by the build (see
 * scripts/prerender.ts) so each page arrives with its content, for search engines, link
 * previews and a fast first paint; the browser then hydrates it.
 */
export function render(urlPath: string): string {
  const locale: Locale = /^\/ar(\/|$)/.test(urlPath) ? "ar" : "en";
  const path = urlPath.replace(/^\/ar(?=\/|$)/, "").replace(/(.)\/$/, "$1") || "/";
  return renderToString(
    <IntlProvider locale={locale} messages={locale === "ar" ? ar : en} timeZone="UTC">
      <PathProvider value={urlPath}>{pageAt(path)}</PathProvider>
    </IntlProvider>,
  );
}
