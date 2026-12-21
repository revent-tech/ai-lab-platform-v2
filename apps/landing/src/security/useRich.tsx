import type { ReactNode } from "react";
import { useLocale, useTranslations } from "use-intl";
import { localePath } from "@/i18n";
import { gradientText } from "@/lib/layout.ts";
import type { Rich } from "./types.ts";

/** Formats a message of the security copy, with the inline markup it may carry. */
export function useRich(): Rich {
  const t = useTranslations("security");
  const locale = useLocale();

  const tags = {
    em: (chunks: ReactNode) => <em className={gradientText}>{chunks}</em>,
    b: (chunks: ReactNode) => <strong>{chunks}</strong>,
    mail: (chunks: ReactNode) => (
      <a className="underline" href={`mailto:${String(chunks)}`}>
        {chunks}
      </a>
    ),
    privacy: (chunks: ReactNode) => (
      <a className="underline" href={localePath(locale, "/privacy")}>
        {chunks}
      </a>
    ),
  };
  // The keys are built from the document's shape, which the message types cannot follow.
  const rich = (key: string) =>
    (t.rich as unknown as (k: string, v: typeof tags) => ReactNode)(key, tags);
  return rich;
}
