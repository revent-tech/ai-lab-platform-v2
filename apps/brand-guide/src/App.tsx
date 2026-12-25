import { DirectionProvider } from "@repo/ui/components/direction";
import { ToastProvider } from "@repo/ui/components/toast";
import { Header } from "@/guide/Header.tsx";
import { LocaleContext } from "@/guide/locale.ts";
import { usePreferences } from "@/guide/use-preferences.ts";
import { PageTitle } from "@/pages/PageTitle.tsx";
import { start } from "@/pages/pages.ts";
import { usePage } from "@/pages/use-page.ts";

export function App() {
  const { locale, dark, setLocale, toggleTheme } = usePreferences();
  const page = usePage();

  return (
    <LocaleContext value={locale}>
      <DirectionProvider dir={locale === "ar" ? "rtl" : "ltr"}>
        <ToastProvider>
          {/* The guide is written in English; only the examples follow the chosen language. */}
          <div lang="en" dir="ltr">
            <DirectionProvider dir="ltr">
              <Header
                page={page}
                locale={locale}
                dark={dark}
                onLocale={setLocale}
                onTheme={toggleTheme}
              />
            </DirectionProvider>
            <main className="mx-auto w-[min(1176px,91%)] pb-24">
              {page !== start && <PageTitle title={page.title} text={page.text} />}
              <page.Component />
            </main>
          </div>
        </ToastProvider>
      </DirectionProvider>
    </LocaleContext>
  );
}
