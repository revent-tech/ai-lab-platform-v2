import type { ReactNode } from "react";
import { IntlProvider } from "use-intl";
import { PathProvider } from "@/lib/path.tsx";

/** One locale's messages (or a subset of them, for an island) and the page path. */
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
      <PathProvider value={path}>{children}</PathProvider>
    </IntlProvider>
  );
}
