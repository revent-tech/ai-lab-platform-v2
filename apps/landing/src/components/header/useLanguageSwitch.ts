import type { MouseEvent as ReactMouseEvent } from "react";
import { useLocale } from "use-intl";
import { saveLocaleCookie, switchPath } from "@/i18n";
import { usePath } from "@/lib/path.tsx";

/** The link to the other language, and the click handler that keeps the choice for the app. */
export function useLanguageSwitch() {
  const locale = useLocale();
  const otherLocale = locale === "en" ? "ar" : "en";
  const path = usePath();
  // The section is added when the link is followed (see switchLanguage).
  const otherLocaleHref = switchPath(otherLocale, path, "");
  // Just before the language link is followed: refresh the section it keeps, and save the
  // choice for the app's pages, such as /login and /app.
  const switchLanguage = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = switchPath(otherLocale);
    saveLocaleCookie(otherLocale);
  };
  return { otherLocale, otherLocaleHref, switchLanguage };
}
