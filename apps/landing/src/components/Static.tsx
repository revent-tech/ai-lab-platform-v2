import { Brief } from "@/components/sections/Brief.tsx";
import { End } from "@/components/sections/End.tsx";
import { Footer } from "@/components/sections/Footer.tsx";
import { Founders } from "@/components/sections/Founders.tsx";
import { Integrations } from "@/components/sections/Integrations.tsx";
import { Language } from "@/components/sections/Language.tsx";
import { Tour } from "@/components/sections/Tour.tsx";
import { Trust } from "@/components/sections/Trust.tsx";
import { Updates } from "@/components/sections/Updates.tsx";
import { ExploreHero } from "@/explore/ExploreHero.tsx";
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
  | "ExploreHero"
  | "Footer"
  | "NotFound"
  | "Legal";

const sections = {
  Tour,
  Language,
  Trust,
  Integrations,
  Brief,
  Founders,
  End,
  ExploreHero,
} as unknown as Record<string, () => React.ReactNode>;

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
        <Updates releases={releases ?? []} />
      ) : (
        <Section />
      )}
    </Providers>
  );
}
