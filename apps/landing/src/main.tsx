import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { IntlProvider } from "use-intl";
import "./index.css";
import App from "./App.tsx";
import { messages, pageLocale } from "./i18n";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IntlProvider locale={pageLocale} messages={messages[pageLocale]} timeZone="UTC">
      <App />
    </IntlProvider>
  </StrictMode>,
);
