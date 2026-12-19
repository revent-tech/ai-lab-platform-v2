import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { Talk } from "@/components/marketing/Talk.tsx";
import { APP_URL } from "@/data";
import { awards, press } from "@/custom-agents-data.ts";
import { localePath } from "@/i18n/index.ts";
import { anchor, block, split, wrap } from "@/lib/layout.ts";

const logo = "bg-white object-contain rounded-[9px]";

/** Recognition, FAQs, the ready-made agents and the contact card. */
export function End() {
  const t = useTranslations("customAgentsEnd");
  const locale = useLocale() as "en" | "ar";
  const items = (t.raw("faq.items") as unknown[]).map((_, i) => i);
  const texts = t.raw("trust.awards") as { name: string; text: string }[];
  return (
    <>
      <section id="trust" className={cn(wrap, block, anchor)}>
        <Badge variant="eyebrow">{t("trust.caption")}</Badge>
        <h2 className="mb-0">{t("trust.title")}</h2>
        <div className="my-10 grid grid-cols-3 gap-x-8 max-[1080px]:grid-cols-2 max-[740px]:grid-cols-1">
          {awards.map((a, i) => {
            const Tag = a.href ? "a" : "article";
            return (
              <Tag
                key={a.img}
                {...(a.href ? { href: a.href, target: "_blank", rel: "noopener" } : {})}
                className="flex items-center gap-[15px] border-t border-border py-[22px] leading-[1.4]"
              >
                <img
                  className={cn(logo, "h-[62px] w-[26%] max-w-24 p-1.5")}
                  src={a.img}
                  alt=""
                  width="96"
                  height="62"
                  loading="lazy"
                />
                <div>
                  <b className="text-[17px] font-semibold">{texts[i]!.name}</b>
                  <small className="mt-1 block text-sm text-muted-foreground">
                    {texts[i]!.text}
                  </small>
                </div>
              </Tag>
            );
          })}
        </div>
        <h3>{t("trust.press")}</h3>
        <div className="mt-[25px] flex flex-wrap items-center justify-between gap-5">
          {press.map((p) => (
            <a
              key={p.href}
              className="flex items-center gap-2.5 text-brand transition-transform hover:-translate-y-0.5"
              href={p.href}
              target="_blank"
              rel="noopener"
            >
              <img
                className={cn(logo, "h-[62px] w-[140px] p-2 max-[1080px]:w-[118px]")}
                src={p.img}
                alt={p.label}
                loading="lazy"
              />
              <PIcon name="up" className="size-4" />
            </a>
          ))}
        </div>
      </section>

      <div id="faq" className={cn(anchor, "border-y border-border bg-card")}>
        <div className={cn(wrap, block, split, "items-start")}>
          <div>
            <Badge variant="eyebrow">{t("faq.caption")}</Badge>
            <h2 className="mb-0">{t("faq.title")}</h2>
            <a
              className="mt-6 flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
              href={localePath(locale, "/security")}
            >
              {t("faq.security")}
              <PIcon name="up" />
            </a>
          </div>
          <Accordion type="single" collapsible className="border-b border-border">
            {items.map((i) => (
              <AccordionItem key={i} value={String(i)}>
                <AccordionTrigger>{t(`faq.items.${i}.q`)}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-[17px]">{t(`faq.items.${i}.a`)}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>

      <section
        className={cn(
          wrap,
          "flex items-center gap-[34px] py-[66px] max-[1080px]:gap-[22px] max-[740px]:flex-col max-[740px]:items-start",
        )}
      >
        <div aria-hidden="true" dir="ltr" className="flex items-center">
          {[
            { n: 2, tint: "color-mix(in_srgb,var(--color-accent-amber)_18%,white)" },
            { n: 0, tint: "color-mix(in_srgb,var(--color-brand-purple)_20%,white)" },
            { n: 1, tint: "color-mix(in_srgb,var(--color-brand-teal)_20%,white)" },
          ].map(({ n, tint }, i) => (
            <img
              key={n}
              className={cn(
                "w-[76px] rounded-full border-[3px] border-background p-2.5 max-[1080px]:w-16",
                i === 1 && "z-[1] -mx-3",
              )}
              style={{ background: `linear-gradient(130deg, white, ${tint.replaceAll("_", " ")})` }}
              src={`/media/${n}.webp`}
              alt=""
              width="76"
              height="76"
              loading="lazy"
            />
          ))}
        </div>
        <div>
          <h3>{t("ready.title")}</h3>
          <p className="mt-2.5 max-w-[55ch] text-base">{t("ready.text")}</p>
        </div>
        <Button asChild variant="outline" size="sm" className="ms-auto max-[740px]:ms-0">
          <a href={`${APP_URL}/#agents`}>
            {t("ready.cta")}
            <PIcon name="up" />
          </a>
        </Button>
      </section>
      <Talk ns="customAgentsEnd.talk" />
    </>
  );
}
