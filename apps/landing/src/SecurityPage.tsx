import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import type { ReactNode } from "react";
import { useLocale, useMessages, useTranslations } from "use-intl";
import { Header } from "./components/Header";
import { Footer } from "./components/Sections";
import { APP_URL } from "./data";
import { localePath } from "./i18n";
import { anchor, block, gradientText, wrap } from "./lib/layout";

/** The brief is kept on the app's host; the landing links to it instead of copying it. */
const BRIEF_URL = `${APP_URL}/media/security/revent-ai-lab-security-brief-2026-09.pdf`;

/** The page's copy, as under `security` in the locale files. */
type Doc = {
  eyebrow: string;
  title: string;
  lead: string;
  verified: string;
  chips: string[];
  built: { eyebrow: string; title: string; items: { title: string; paras: string[] }[] };
  lifecycle: { eyebrow: string; title: string; steps: { title: string; text: string }[] };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  subs: { eyebrow: string; title: string; intro: string; heads: string[]; rows: string[][] };
  status: {
    eyebrow: string;
    title: string;
    doneTitle: string;
    done: string[];
    nextTitle: string;
    next: string[];
    brief: string;
    download: string;
  };
  contact: { title: string; text: string; email: string };
};

const eyebrowGap = "mb-0";
const sectionHead = "mb-10 max-w-[720px]";

/**
 * The security page. Its copy comes from the app's own /security page, so a change there must
 * be made here too. Inline markup in the messages: <em> for the gradient words in the title,
 * <b> for emphasis, <mail> for an address that is also its own text, and <privacy> for the
 * link to the privacy policy.
 */
export function SecurityPage() {
  const t = useTranslations("security");
  const locale = useLocale();
  const doc: Doc = useMessages().security;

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

  return (
    <>
      <Header />
      <main>
        <section className={cn(wrap, "pt-[67px] pb-14 max-[900px]:pt-12")}>
          <Badge variant="eyebrow" className={eyebrowGap}>
            {doc.eyebrow}
          </Badge>
          <h1 className="mt-5 max-w-[20ch] text-[clamp(40px,5.3vw,76px)] leading-[1.1] tracking-[-0.03em] text-balance">
            {rich("title")}
          </h1>
          <p className="mt-5 max-w-[640px] text-lg">{doc.lead}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {doc.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-border px-3.5 py-1.5 text-xs font-medium"
              >
                {chip}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">{doc.verified}</p>
        </section>

        <section className={cn(wrap, block, anchor, "border-t border-border")}>
          <div className={sectionHead}>
            <Badge variant="eyebrow">{doc.built.eyebrow}</Badge>
            <h2>{doc.built.title}</h2>
          </div>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-10 max-[780px]:grid-cols-1">
            {doc.built.items.map((item, i) => (
              <li key={i} className="border-t border-border pt-6">
                <h3 className="mb-3 text-xl">{item.title}</h3>
                <div className="flex flex-col gap-3">
                  {item.paras.map((_, j) => (
                    <p key={j} className="text-base">
                      {rich(`built.items.${i}.paras.${j}`)}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={cn(wrap, block, anchor, "border-t border-border")}>
          <div className={sectionHead}>
            <Badge variant="eyebrow">{doc.lifecycle.eyebrow}</Badge>
            <h2>{doc.lifecycle.title}</h2>
          </div>
          <ol className="grid grid-cols-3 gap-x-10 gap-y-10 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
            {doc.lifecycle.steps.map((step, i) => (
              <li key={i} className="border-t border-border pt-6">
                <span className="text-sm font-medium text-muted-foreground">{i + 1}</span>
                <h3 className="mt-1 mb-2 text-xl">{step.title}</h3>
                <p className="text-base">{rich(`lifecycle.steps.${i}.text`)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={cn(wrap, block, anchor, "border-t border-border")}>
          <div className={sectionHead}>
            <Badge variant="eyebrow">{doc.faq.eyebrow}</Badge>
            <h2>{doc.faq.title}</h2>
          </div>
          <Accordion type="single" collapsible className="max-w-[820px]">
            {doc.faq.items.map((item, i) => (
              <AccordionItem key={i} value={String(i)}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>
                  <p>{rich(`faq.items.${i}.a`)}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className={cn(wrap, block, anchor, "border-t border-border")}>
          <div className={sectionHead}>
            <Badge variant="eyebrow">{doc.subs.eyebrow}</Badge>
            <h2>{doc.subs.title}</h2>
            <p className="mt-3">{doc.subs.intro}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-start text-sm">
              <thead>
                <tr>
                  {doc.subs.heads.map((h) => (
                    <th key={h} className="border-b border-border py-3 pe-4 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {doc.subs.rows.map((row, i) => (
                  <tr key={i} className="align-top">
                    {row.map((_, j) => (
                      <td
                        key={j}
                        className={cn(
                          "border-b border-border py-3 pe-4",
                          j === 0 && "font-medium whitespace-nowrap",
                        )}
                      >
                        {rich(`subs.rows.${i}.${j}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={cn(wrap, block, anchor, "border-t border-border")}>
          <div className={sectionHead}>
            <Badge variant="eyebrow">{doc.status.eyebrow}</Badge>
            <h2>{doc.status.title}</h2>
          </div>
          <div className="grid grid-cols-2 gap-10 max-[780px]:grid-cols-1">
            <div>
              <h3 className="mb-3 text-xl">{doc.status.doneTitle}</h3>
              <ul className="flex list-disc flex-col gap-2 ps-6">
                {doc.status.done.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-xl">{doc.status.nextTitle}</h3>
              <ul className="flex list-disc flex-col gap-2 ps-6">
                {doc.status.next.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-10 max-w-[720px]">{doc.status.brief}</p>
          <Button asChild variant="outline" className="mt-5">
            <a href={BRIEF_URL} download>
              {doc.status.download}
            </a>
          </Button>
        </section>

        <section className={cn(wrap, block, anchor, "border-t border-border text-center")}>
          <h2>{doc.contact.title}</h2>
          <p className="mx-auto mt-3 max-w-[560px]">{doc.contact.text}</p>
          <Button asChild className="mt-6">
            <a href={`mailto:${doc.contact.email}`}>{doc.contact.email}</a>
          </Button>
        </section>
      </main>
      <Footer />
    </>
  );
}
