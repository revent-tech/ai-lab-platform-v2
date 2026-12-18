import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { IntlProvider } from "use-intl";
import "./index.css";
import { loadMessages, pageLocale } from "./i18n";

/** Renders a page into #root in the language of its <html lang>. */
export async function mount(page: ReactNode) {
  const messages = await loadMessages(pageLocale);
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <IntlProvider locale={pageLocale} messages={messages} timeZone="UTC">
        {page}
      </IntlProvider>
    </StrictMode>,
  );
}
