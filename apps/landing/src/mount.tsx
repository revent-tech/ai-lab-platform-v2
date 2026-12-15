import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { IntlProvider } from "use-intl";
import "./index.css";
import { messages, pageLocale } from "./i18n";

/** Renders a page into #root in the language of its <html lang>. */
export function mount(page: ReactNode) {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <IntlProvider locale={pageLocale} messages={messages[pageLocale]} timeZone="UTC">
        {page}
      </IntlProvider>
    </StrictMode>,
  );
}
