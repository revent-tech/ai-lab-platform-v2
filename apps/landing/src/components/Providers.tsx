import type { ReactNode } from "react";
import { IntlProvider } from "use-intl";
import { DirectionProvider } from "@repo/ui/components/direction";
import { direction } from "@/i18n";
import { PathProvider } from "@/lib/path.tsx";

/** One locale's messages (or a subset of them, for an island), its direction and the page path. */
export function Providers({
  locale,
  messages,
  path,
  children,
}: {
  locale: "en" | "ar";
  messages: Record<string, unknown>;
  path: string;
  children: ReactNode;
}) {
  return (
    <IntlProvider locale={locale} messages={messages as never} timeZone="UTC">
      <DirectionProvider dir={direction(locale)}>
        <PathProvider value={path}>{children}</PathProvider>
      </DirectionProvider>
    </IntlProvider>
  );
}
