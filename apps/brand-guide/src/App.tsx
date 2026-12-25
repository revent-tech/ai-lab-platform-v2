import { DirectionProvider } from "@repo/ui/components/direction";
import { ToastProvider } from "@repo/ui/components/toast";
import { Agents } from "@/foundations/Agents.tsx";
import { Colors } from "@/foundations/Colors.tsx";
import { Identity } from "@/foundations/Identity.tsx";
import { Shape } from "@/foundations/Shape.tsx";
import { Typography } from "@/foundations/Typography.tsx";
import { Voice } from "@/foundations/Voice.tsx";
import { ExampleSection } from "@/guide/ExampleSection.tsx";
import { exampleGroups } from "@/guide/examples.ts";
import { Header } from "@/guide/Header.tsx";
import { Intro } from "@/guide/Intro.tsx";
import { LocaleContext } from "@/guide/locale.ts";
import { usePreferences } from "@/guide/use-preferences.ts";

export function App() {
  const { locale, dark, setLocale, toggleTheme } = usePreferences();

  return (
    <LocaleContext value={locale}>
      <DirectionProvider dir={locale === "ar" ? "rtl" : "ltr"}>
        <ToastProvider>
          {/* The guide is written in English; only the examples follow the chosen language. */}
          <div lang="en" dir="ltr">
            <DirectionProvider dir="ltr">
              <Header locale={locale} dark={dark} onLocale={setLocale} onTheme={toggleTheme} />
            </DirectionProvider>
            <main className="mx-auto w-[min(1176px,91%)] pb-24">
              <Intro />
              <Identity />
              <Colors />
              <Typography />
              <Shape />
              <Agents />
              {exampleGroups.map((group) => (
                <ExampleSection key={group.id} group={group} />
              ))}
              <Voice />
            </main>
          </div>
        </ToastProvider>
      </DirectionProvider>
    </LocaleContext>
  );
}
