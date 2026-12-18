import { cn } from "@repo/ui/lib/utils";
import type { ReactNode } from "react";
import { useLocale, useMessages, useTranslations } from "use-intl";
import { Header } from "./components/Header";
import { Footer } from "./components/Sections";
import { APP_URL } from "./data";
import { localePath } from "./i18n";
import { block, wrap } from "./lib/layout";

/** A legal document's copy, as under `legal.<doc>` in the locale files. */
type LegalDoc = {
  title: string;
  effective: string;
  sections: { heading?: string; blocks: (string | string[])[] }[];
};

export type LegalSlug = "privacy" | "terms";

const text = (chunks: ReactNode) => (Array.isArray(chunks) ? chunks.join("") : String(chunks));

/**
 * One of the legal documents. The copy comes from the app's own /privacy and /terms pages,
 * so a change there must be made here too. Inline markup in the messages: <b> for lead-ins,
 * <mail> and <app> for an address or app path that is also its own text, and <privacy>,
 * <terms> for links to the other documents.
 */
export function LegalPage({ slug }: { slug: LegalSlug }) {
  const t = useTranslations(`legal.${slug}`);
  const tLegal = useTranslations("legal");
  const locale = useLocale();
  const doc: LegalDoc = useMessages().legal[slug];

  const tags = {
    b: (chunks: ReactNode) => <strong>{chunks}</strong>,
    mail: (chunks: ReactNode) => <a href={`mailto:${text(chunks)}`}>{chunks}</a>,
    app: (chunks: ReactNode) => <a href={`${APP_URL}${text(chunks)}`}>{chunks}</a>,
    privacy: (chunks: ReactNode) => <a href={localePath(locale, "/privacy")}>{chunks}</a>,
    terms: (chunks: ReactNode) => <a href={localePath(locale, "/terms")}>{chunks}</a>,
  };

  // The keys are built from the document's shape, which the message types cannot follow.
  const rich = (key: string) =>
    (t.rich as unknown as (k: string, v: typeof tags) => ReactNode)(key, tags);

  return (
    <>
      <Header />
      <main>
        <article className={cn(wrap, block, "max-w-[820px] [&_a]:underline")}>
          <p className="text-sm tracking-wide text-muted-foreground uppercase">
            {tLegal("eyebrow")}
          </p>
          <h1 className="mt-2 text-[clamp(38px,4vw,56px)]">{doc.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{doc.effective}</p>
          {doc.sections.map((section, i) => (
            <section key={i} className="mt-8 first:mt-6">
              {section.heading && <h2 className="mb-3 text-2xl">{section.heading}</h2>}
              <div className="flex flex-col gap-4 text-base leading-[1.7]">
                {section.blocks.map((b, j) =>
                  Array.isArray(b) ? (
                    <ul key={j} className="flex list-disc flex-col gap-2 ps-6">
                      {b.map((_, k) => (
                        <li key={k}>{rich(`sections.${i}.blocks.${j}.${k}`)}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={j}>{rich(`sections.${i}.blocks.${j}`)}</p>
                  ),
                )}
              </div>
            </section>
          ))}
        </article>
      </main>
      <Footer className="border-t border-border" />
    </>
  );
}
