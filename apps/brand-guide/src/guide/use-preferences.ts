import { useEffect, useState } from "react";
import type { Locale } from "@/guide/locale.ts";

/** Theme and example language, applied to <html> so that dialogs and menus follow them too. */
export function usePreferences() {
  const [locale, setLocale] = useState<Locale>("en");
  const [dark, setDark] = useState(() => matchMedia("(prefers-color-scheme: dark)").matches);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    root.dataset.theme = dark ? "dark" : "light";
  }, [locale, dark]);

  return { locale, dark, setLocale, toggleTheme: () => setDark((d) => !d) };
}
