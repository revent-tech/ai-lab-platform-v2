import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { cn } from "@repo/ui/lib/utils";
import type { ReactNode } from "react";
import { useLocale, useTranslations } from "use-intl";
import { FOUNDER_CALL_URL } from "@/data";
import { localePath } from "@/i18n";
import { anchor, block, wrap } from "@/lib/layout";

/** FAQ entries and where each answer's `<link>` goes, if it has one: an app URL or a landing path. */
const faqs = [
  { key: "connect" },
  { key: "approve" },
  { key: "access", href: "/security" },
  { key: "free", href: "/pricing" },
  { key: "discuss", href: FOUNDER_CALL_URL },
] as const satisfies readonly { key: string; href?: string }[];

export function Faq() {
  const t = useTranslations("faq");
  const locale = useLocale();
  // Paths starting with "/" are landing pages, in the page's language.
  const landingHref = (href: string) => (href.startsWith("/") ? localePath(locale, href) : href);
  return (
    <section className={cn(wrap, block, anchor, "max-w-[820px] border-t border-border")} id="faq">
      <h2>{t("title")}</h2>
      <Accordion type="single" collapsible>
        {faqs.map((f) => (
          <AccordionItem key={f.key} value={f.key}>
            <AccordionTrigger>{t(`items.${f.key}.question`)}</AccordionTrigger>
            <AccordionContent className="[&_a]:underline">
              <p>
                {t.rich(`items.${f.key}.answer`, {
                  link: (chunks: ReactNode) =>
                    "href" in f ? <a href={landingHref(f.href)}>{chunks}</a> : chunks,
                })}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
