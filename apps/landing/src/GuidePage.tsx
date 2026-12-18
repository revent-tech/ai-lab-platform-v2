import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef, useState } from "react";
import { useLocale, useMessages, useTranslations } from "use-intl";
import { GuideMotion } from "./components/GuideMotion";
import { Header } from "./components/Header";
import { Icon } from "./components/Icon";
import { Footer } from "./components/Sections";
import { agents, tones, APP_URL, type GuideSlug, type IconName } from "./data";
import { localePath } from "./i18n";
import { guideArt, toolLogos } from "./lib/guide-art";
import { textLink, wrap } from "./lib/layout";

/** The sample screen beside a walkthrough step. Each step fills in the parts it shows. */
type Mock = {
  label: string;
  title: string;
  text?: string;
  rows?: { term: string; detail: string }[];
  post?: { en: string; ar: string };
  stats?: { label: string; value: string }[];
  next?: { label: string; text: string };
  note?: string;
};

/** A guide's copy, as under `guides.<slug>` in the locale files. */
type Guide = {
  summary: string;
  setup: string;
  workflow: {
    eyebrow: string;
    title: string;
    body: string;
    steps: { tab: string; title: string; body: string; mock: Mock }[];
  };
  audience: { eyebrow: string; title: string; items: { title: string; body: string }[] };
  connections: {
    eyebrow: string;
    title: string;
    body: string;
    items: { title: string; body: string }[];
  };
  plans: { eyebrow: string; title: string; free: string; pro: string; max: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  end: { title: string; body: string; cta: string };
};

const link = "text-(--color-brand-indigo) dark:text-(--color-accent-sky)";
const surface = "bg-(--surface-elevated) dark:bg-(--surface-card)";
const tint = "bg-(--surface-card) dark:bg-(--color-navy-850)";
const section = "py-(--guide-padding)";
const anchor = "scroll-mt-[calc(var(--guide-nav)+8px-var(--guide-padding))]";
const guideLinks = [
  ["workflow", "workflow"],
  ["audience", "audience"],
  ["connections", "connections"],
  ["tiers", "plans"],
  ["questions", "faq"],
] as const;

function GuideNav({ inputs }: { inputs?: boolean }) {
  const t = useTranslations("guide");
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = guideLinks.map(([id]) => document.getElementById(id)!);
    const update = () => {
      const bar = nav.current;
      if (!bar) return;
      const style = getComputedStyle(bar);
      const edge =
        bar.getBoundingClientRect().bottom + parseFloat(style.getPropertyValue("--anchor-gap")) + 2;
      const padding = parseFloat(style.getPropertyValue("--guide-padding"));
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top + padding <= edge,
      );
      setActive(current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav
      ref={nav}
      aria-label={t("sectionsLabel")}
      className="sticky top-[calc(var(--bar-bottom)+8px)] z-[5] h-(--guide-nav) border-y border-(--border-default) bg-background print:hidden"
    >
      <div
        className={cn(
          wrap,
          "flex h-full items-center gap-[clamp(18px,3vw,46px)] text-[15px] font-medium max-[1000px]:text-sm max-[640px]:grid max-[640px]:grid-cols-3 max-[640px]:grid-rows-2 max-[640px]:gap-x-1 max-[640px]:gap-y-0 max-[390px]:text-xs",
        )}
      >
        {guideLinks.map(([id, key]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="relative flex h-full items-center leading-tight aria-[current=location]:text-brand aria-[current=location]:shadow-[inset_0_-2px_0_var(--color-brand-purple)] max-[640px]:justify-center max-[640px]:text-center"
          >
            {inputs && key === "connections" ? t("inputs") : t(`nav.${key}`)}
          </a>
        ))}
        <button
          type="button"
          onClick={() => print()}
          title={t("print")}
          className={cn(
            link,
            "ms-auto flex h-full items-center justify-center gap-2 hover:underline max-[720px]:w-10 max-[640px]:ms-0 max-[640px]:w-full",
          )}
        >
          <Icon name="printer" className="size-[18px]" />
          <span className="max-[720px]:sr-only">{t("print")}</span>
        </button>
      </div>
    </nav>
  );
}

const heading = "mb-5 text-[clamp(38px,4vw,60px)]";
const three =
  "mt-10 grid grid-cols-3 gap-[5%] max-[780px]:grid-cols-1 max-[780px]:gap-6 print:block [&>article]:border-t [&>article]:border-(--border-default) [&>article]:pt-6 print:[&>article]:my-3 print:[&>article]:pt-1";
export function GuidePage({ slug }: { slug: GuideSlug }) {
  const t = useTranslations("guide");
  const tAgents = useTranslations("agents");
  const tDepartments = useTranslations("departments");
  const tPricing = useTranslations("pricing");
  const locale = useLocale();
  const guide: Guide = useMessages().guides[slug];
  const agent = agents.find((a) => a.slug === slug)!;
  const name = tAgents(`${slug}.name`);
  const { paid, inputs, connections } = guideArt[slug];
  const cta = paid ? localePath(locale, "/pricing") : `${APP_URL}/signup`;
  const audienceIcons: IconName[] =
    slug === "growth-officer" ? ["exec", "support", "growth"] : ["exec", agent.icon, "grid"];
  const [step, setStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<string[]>([]);

  // The language switch preserves the hash before the translated sections mount.
  useEffect(() => {
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  // Printing shows every answer, then folds back the ones that were closed.
  useEffect(() => {
    let before: string[] = [];
    const open = () =>
      setOpenFaq((current) => {
        before = current;
        return guide.faq.items.map((_, i) => String(i));
      });
    const fold = () => setOpenFaq(before);
    addEventListener("beforeprint", open);
    addEventListener("afterprint", fold);
    return () => {
      removeEventListener("beforeprint", open);
      removeEventListener("afterprint", fold);
    };
  }, [guide]);

  return (
    <>
      <Header />
      <main className="[--guide-nav:56px] [--guide-padding:94px] max-[780px]:[--guide-padding:60px] max-[640px]:[--guide-nav:84px]">
        <section
          className={cn(
            wrap,
            "grid grid-cols-2 items-center gap-[4%] pt-16 pb-[68px] max-[780px]:max-w-[560px] max-[780px]:grid-cols-1 max-[780px]:gap-[38px] max-[780px]:py-10 print:block print:py-2",
          )}
        >
          <div>
            <nav aria-label={t("breadcrumb")}>
              <ol className="m-0 flex list-none items-center gap-[11px] p-0 text-[15px] font-medium text-muted-foreground">
                <li>
                  <a className={link} href={`${localePath(locale)}#agents`}>
                    {t("agents")}
                  </a>
                </li>
                <li aria-hidden="true" className="flex">
                  <Icon name="next" className="size-3.5" />
                </li>
                <li>{tDepartments(agent.department)}</li>
              </ol>
            </nav>
            <h1 className="my-6 text-[clamp(48px,5.68vw,83px)] leading-[1.12] text-balance tracking-[-0.048em] rtl:tracking-normal [word-spacing:.025em] max-[1000px]:text-[5.65vw] max-[780px]:my-5 max-[780px]:text-[clamp(39px,11vw,68px)] print:text-[36px]">
              {name}
            </h1>
            <p className="max-w-[490px] text-[clamp(18px,1.55vw,22px)] max-[780px]:text-lg">
              {guide.summary}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 max-[780px]:mt-[23px] max-[780px]:gap-2 print:hidden">
              <Button
                asChild
                className="max-[1000px]:h-12 max-[1000px]:px-4 max-[1000px]:text-sm max-[350px]:w-full"
              >
                <a href={cta}>
                  {paid ? t("paidStart") : t("start")} <Icon name="right" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="max-[1000px]:h-12 max-[1000px]:px-4 max-[1000px]:text-sm max-[350px]:w-full"
              >
                <a href="#workflow">
                  <Icon name="play" className="size-[1em]" /> {t("seeHow")}
                </a>
              </Button>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-[23px] text-sm text-muted-foreground max-[780px]:gap-[17px] max-[405px]:text-[13px] print:hidden">
              <span className="flex items-center gap-[7px]">
                <Icon name="check" className={link} />
                {paid ? t("paidNote") : t("noCard")}
              </span>
              <span className="flex items-center gap-[7px]">
                <Icon name="clock" className={link} />
                {guide.setup}
              </span>
            </div>
          </div>

          {/* The agent's artwork with sample activity cards; each card opens its walkthrough step. */}
          <div
            role="group"
            style={{ "--guide-accent": tones[agent.art] } as React.CSSProperties}
            aria-label={t("illustration", { name })}
            className="@container relative isolate aspect-[1.09] overflow-hidden rounded-[36px] bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_srgb,var(--guide-accent)_35%,transparent),transparent_70%),linear-gradient(135deg,color-mix(in_srgb,var(--color-brand-blue)_14%,transparent),color-mix(in_srgb,var(--guide-accent)_17%,transparent)_58%,color-mix(in_srgb,var(--color-accent-magenta)_10%,transparent))] before:absolute before:inset-0 before:bg-[radial-gradient(var(--text-muted)_.85px,transparent_1px)] before:bg-size-[16px_16px] before:bg-center before:opacity-[.28] before:content-[''] max-[780px]:rounded-[25px] print:hidden"
          >
            <GuideMotion scene={slug} select={setStep} />
            <small className="absolute start-[6%] bottom-[5%] text-[2.2cqw] text-muted-foreground">
              {t("sample")}
            </small>
          </div>
        </section>

        <GuideNav inputs={inputs} />

        <section id="workflow" className={cn(wrap, section, anchor, "print:py-4")}>
          <Badge variant="eyebrow">{guide.workflow.eyebrow}</Badge>
          <h2 className={heading}>{guide.workflow.title}</h2>
          <p>{guide.workflow.body}</p>
          <div className="mt-[46px] grid grid-cols-[24%_1fr] items-center gap-[4%] max-[1000px]:grid-cols-1 max-[1000px]:gap-5 max-[780px]:mt-6 print:block">
            <div
              role="group"
              aria-label={t("stepsLabel")}
              className="grid gap-2 max-[1000px]:flex max-[1000px]:flex-wrap max-[780px]:gap-1.5 print:hidden"
            >
              {guide.workflow.steps.map((s, i) => (
                <button
                  key={s.tab}
                  type="button"
                  aria-pressed={step === i}
                  onClick={() => setStep(i)}
                  className={cn(
                    "flex items-center gap-[13px] rounded-[15px] p-[17px] text-start font-medium text-muted-foreground transition-colors max-[1000px]:gap-[7px] max-[1000px]:px-3.5 max-[1000px]:py-2.5 max-[1000px]:text-[15px] max-[780px]:p-[9px] max-[780px]:text-sm",
                    step === i
                      ? cn("bg-secondary", link)
                      : "hover:bg-(--surface-card) dark:hover:bg-(--color-navy-850)",
                  )}
                >
                  <span className="text-[13px] max-[780px]:hidden">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.tab}
                  <Icon name="next" className="ms-auto size-4 max-[1000px]:hidden" />
                </button>
              ))}
            </div>
            <div
              className={cn(
                tint,
                "grid min-h-[440px] rounded-[28px] bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-brand-teal)_9%,transparent),color-mix(in_srgb,var(--color-brand-purple)_15%,transparent))] p-[5%] max-[1000px]:min-h-0 max-[780px]:p-6 max-[405px]:p-4 print:block print:min-h-0 print:bg-none print:p-0",
              )}
            >
              {guide.workflow.steps.map((s, i) => (
                <article
                  key={s.tab}
                  className={cn(
                    "grid-cols-[1fr_1.1fr] items-center gap-[6%] max-[780px]:grid-cols-1 max-[780px]:gap-6 print:my-3 print:block print:break-inside-avoid",
                    step === i ? "grid animate-[enter_.35s_ease-out]" : "hidden",
                  )}
                >
                  <div>
                    <h3 className="mb-[15px] text-[30px] leading-[1.15] max-[780px]:text-[25px] print:mb-1 print:text-base">
                      {s.title}
                    </h3>
                    <p className="text-[17px] max-[780px]:text-base">{s.body}</p>
                  </div>
                  <StepMock mock={s.mock} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="audience" className={cn(tint, anchor)}>
          <div className={cn(wrap, section, "print:py-4")}>
            <Badge variant="eyebrow">{guide.audience.eyebrow}</Badge>
            <h2 className={heading}>{guide.audience.title}</h2>
            <div className={cn(three, guide.audience.items.length === 2 && "grid-cols-2")}>
              {guide.audience.items.map((item, i) => (
                <article key={item.title}>
                  <Icon name={audienceIcons[i]!} className={cn(link, "mb-4 size-6 print:hidden")} />
                  <h3 className="print:text-base">{item.title}</h3>
                  <p className="mt-2 text-[17px]">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="connections"
          className={cn(
            wrap,
            section,
            anchor,
            "grid grid-cols-[1fr_1.1fr] items-center gap-[9%] max-[780px]:grid-cols-1 max-[780px]:gap-6 print:block print:py-4",
          )}
        >
          <div>
            <Badge variant="eyebrow">{guide.connections.eyebrow}</Badge>
            <h2 className={heading}>{guide.connections.title}</h2>
            <p>{guide.connections.body}</p>
          </div>
          <div>
            {guide.connections.items.map((item, i) => (
              <article
                key={item.title}
                className="flex items-center gap-[22px] py-[22px] [&+&]:border-t [&+&]:border-(--border-default)"
              >
                {toolLogos.some((tool) => tool === connections[i]) ? (
                  <img
                    className="w-11 flex-none"
                    src={`/media/tools/${connections[i]}.svg`}
                    alt=""
                  />
                ) : (
                  <span
                    className={cn(
                      link,
                      "grid size-11 flex-none place-items-center rounded-xl bg-secondary",
                    )}
                  >
                    <Icon name={connections[i] as IconName} className="size-6" />
                  </span>
                )}
                <div>
                  <h3 className="text-[21px] print:text-base">{item.title}</h3>
                  <p className="mt-2 text-[17px]">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="tiers" className={cn(tint, anchor)}>
          <div className={cn(wrap, section, "print:py-4")}>
            <Badge variant="eyebrow">{guide.plans.eyebrow}</Badge>
            <h2 className={heading}>{guide.plans.title}</h2>
            <div className={three}>
              {(["free", "pro", "max"] as const).map((tier) => (
                <article key={tier}>
                  <h3 className="print:text-base">{tPricing(`${tier}.name`)}</h3>
                  <p className="mt-2 text-[17px]">{guide.plans[tier]}</p>
                </article>
              ))}
            </div>
            <a className={cn(textLink, "print:hidden")} href={localePath(locale, "/pricing")}>
              {t("comparePrices")} <Icon name="right" />
            </a>
          </div>
        </section>

        <section id="questions" className={cn(wrap, section, anchor, "max-w-[840px] print:py-4")}>
          <h2 className={heading}>{guide.faq.title}</h2>
          <Accordion type="multiple" value={openFaq} onValueChange={setOpenFaq}>
            {guide.faq.items.map((item, i) => (
              <AccordionItem
                key={item.question}
                value={String(i)}
                className="print:break-inside-avoid"
              >
                <AccordionTrigger className="print:py-2 print:text-base">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p>{item.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <section className="relative overflow-hidden bg-wash-soft py-[110px] text-center max-[780px]:py-[75px] print:hidden">
          <img
            className="absolute top-[5%] -left-[10%] w-1/4 animate-float-slow"
            src={agent.art === 1 ? "/media/0-320.webp" : "/media/1-320.webp"}
            width="320"
            height="320"
            alt=""
          />
          <img
            className="absolute right-[-10%] bottom-[3%] w-1/4 animate-float-slow"
            src={`/media/${agent.art}-320.webp`}
            width="320"
            height="320"
            alt=""
          />
          <h2 className="mx-auto mb-0 max-w-[72%] text-balance text-[min(5vw,78px)] max-[780px]:mx-auto max-[780px]:max-w-[72%] max-[780px]:text-4xl">
            {guide.end.title}
          </h2>
          <p className="mx-auto my-[18px] max-w-[72%]">{guide.end.body}</p>
          <div className="mt-[29px] flex justify-center">
            <Button asChild>
              <a href={cta}>
                {guide.end.cta} <Icon name="right" />
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer className="print:hidden" />
    </>
  );
}

/** A walkthrough step's sample screen. */
function StepMock({ mock }: { mock: Mock }) {
  const locale = useLocale();
  return (
    <div
      className={cn(
        surface,
        "rounded-[20px] p-[26px] text-[15px] shadow-[0_12px_32px_color-mix(in_srgb,var(--color-navy-850)_7%,transparent)] max-[780px]:p-[19px] print:hidden [&_p]:my-2.5 [&_p]:text-[15px]",
      )}
    >
      <small className={cn(link, "text-[13px] font-semibold")}>{mock.label}</small>
      <h3 className="my-2.5 text-[22px] leading-[1.25]">{mock.title}</h3>
      {mock.stats && (
        <div className="my-5 flex gap-5">
          {mock.stats.map((s) => (
            <div key={s.label} className="text-muted-foreground">
              {s.label}
              <strong className="block text-2xl text-foreground">{s.value}</strong>
            </div>
          ))}
        </div>
      )}
      {mock.text && <p>{mock.text}</p>}
      {/* The post in both languages, the page's own first. */}
      {mock.post &&
        (locale === "ar" ? (["ar", "en"] as const) : (["en", "ar"] as const)).map((lang) => (
          <p
            key={lang}
            lang={lang}
            dir={lang === "ar" ? "rtl" : "ltr"}
            className={lang === "ar" ? "text-[17px]! leading-[1.8] tracking-normal" : undefined}
          >
            {mock.post![lang]}
          </p>
        ))}
      {mock.next && (
        <>
          <small className={cn(link, "text-[13px] font-semibold")}>{mock.next.label}</small>
          <p>{mock.next.text}</p>
        </>
      )}
      {mock.rows && (
        <dl className="mt-[18px] mb-0 grid grid-cols-[minmax(0,auto)_minmax(0,1fr)] [overflow-wrap:anywhere] gap-x-[15px] gap-y-3 border-t border-(--border-default) pt-4 max-[405px]:gap-y-[9px]">
          {mock.rows.map((r) => (
            <div key={r.term} className="contents">
              <dt className="text-muted-foreground">{r.term}</dt>
              <dd className="m-0 font-medium">
                <bdi>{r.detail}</bdi>
              </dd>
            </div>
          ))}
        </dl>
      )}
      {mock.note && <p>{mock.note}</p>}
    </div>
  );
}
