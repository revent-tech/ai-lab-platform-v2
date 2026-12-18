import { StrictMode, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { IntlProvider } from "use-intl";
import "./index.css";
import { loadMessages, pageLocale } from "./i18n";
import { PathProvider } from "./lib/path";

/**
 * Renders a page into #root in the language of its <html lang>. A built page already holds its
 * pre-rendered markup (see entry-server.tsx), which is hydrated in place so nothing is redrawn;
 * in development #root is empty and the page is rendered from scratch.
 */
export async function mount(page: ReactNode) {
  const messages = await loadMessages(pageLocale);
  const root = document.getElementById("root")!;
  const tree = (
    <StrictMode>
      <IntlProvider locale={pageLocale} messages={messages} timeZone="UTC">
        <PathProvider value={location.pathname}>{page}</PathProvider>
      </IntlProvider>
    </StrictMode>
  );
  if (root.hasChildNodes()) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
