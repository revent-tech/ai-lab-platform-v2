import { Footer } from "@/components/Sections.tsx";
import * as S from "@/components/Sections.tsx";
import { NotFoundContent } from "@/NotFoundContent.tsx";
import { LegalContent } from "@/LegalContent.tsx";
import type { TeaserRelease } from "../lib/changelog.ts";
import { messagesFor, type Locale } from "../lib/site.ts";
import { Providers } from "./Providers.tsx";

type Static =
  | "Tour"
  | "Language"
  | "Trust"
  | "Integrations"
  | "Brief"
  | "Updates"
  | "Founders"
  | "End"
  | "Footer"
  | "NotFound"
  | "Legal";

const sections = { ...S } as unknown as Record<string, () => React.ReactNode>;

/** Markup that is drawn at build time and never hydrated. */
export function Static({
  name,
  locale,
  path,
  slug,
  releases,
  className,
}: {
  name: Static;
  locale: Locale;
  path: string;
  slug?: "privacy" | "terms";
  releases?: TeaserRelease[];
  className?: string;
}) {
  const Section = sections[name]!;
  return (
    <Providers locale={locale} messages={messagesFor(locale) as never} path={path}>
      {name === "Footer" ? (
        <Footer className={className} />
      ) : name === "NotFound" ? (
        <NotFoundContent />
      ) : name === "Legal" ? (
        <LegalContent slug={slug!} />
      ) : name === "Updates" ? (
        <S.Updates releases={releases ?? []} />
      ) : (
        <Section />
      )}
    </Providers>
  );
}
