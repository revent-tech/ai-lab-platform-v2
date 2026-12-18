import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { useLocale, useTranslations } from "use-intl";
import { Header } from "./components/Header";
import { Icon } from "./components/Icon";
import { Footer } from "./components/Sections";
import { agents, APP_URL, FOUNDER_CALL_URL, type AgentSlug } from "./data";
import { guideHref } from "./lib/guides";
import { block, gradientText, wrap } from "./lib/layout";
import {
  compareRows,
  defaultInterval,
  freeAgents,
  paidPlans,
  proAgents,
  usd,
  yearlyDeal,
  type Cell,
  type Interval,
  type PaidPlan,
} from "./pricing";

/** `?billing=monthly` or `?billing=yearly` picks the view, as on the app's page. */
function readInterval(): Interval {
  const billing = new URLSearchParams(location.search).get("billing");
  return billing === "monthly" ? "month" : billing === "yearly" ? "year" : defaultInterval;
}

const subscribeNothing = () => () => {};

/** Agent names in the page's language, in its alphabetical order. */
function useAgentNames() {
  const t = useTranslations("agents");
  const locale = useLocale();
  const name = (slug: AgentSlug) => t(`${slug}.name`);
  const sorted = agents
    .map((a) => ({ slug: a.slug, name: name(a.slug) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  const list = (slugs: AgentSlug[]) =>
    new Intl.ListFormat(locale, { type: "conjunction" }).format(slugs.map(name));
  return { sorted, list };
}

// Plan cards: white on light and navy on dark, with a tint of the plan's colour at the art.
const card =
  "relative rounded-[28px] border border-(--border-default) bg-(--surface-elevated) bg-[radial-gradient(ellipse_100%_47%_at_90%_0%,color-mix(in_srgb,var(--hue)_15%,transparent),transparent)] p-[clamp(23px,2.25vw,36px)] shadow-[0_8px_25px_color-mix(in_srgb,var(--color-navy-850)_3.5%,transparent)] rtl:bg-[radial-gradient(ellipse_100%_47%_at_10%_0%,color-mix(in_srgb,var(--hue)_15%,transparent),transparent)] dark:bg-(--surface-card) max-[1100px]:p-[21px] max-[900px]:p-7 max-[540px]:p-[23px]";
const art =
  "pointer-events-none absolute end-[7%] top-[23px] w-[23%] max-w-[94px] animate-float drop-shadow-[0_10px_8px_color-mix(in_srgb,var(--color-navy-850)_12%,transparent)] max-[1100px]:w-[21%] max-[900px]:w-[26%] max-[540px]:max-w-[82px]";
const planName = "mt-[3px] mb-2 text-[31px] leading-[1.2] tracking-[-0.03em]";
const dealPill =
  "rounded-[30px] bg-secondary px-[9px] py-1 text-xs leading-[1.4] font-semibold tracking-[-0.01em] text-(--color-brand-indigo) dark:text-(--color-accent-sky)";
const planButton =
  "my-[25px] h-[49px] w-full text-base max-[1100px]:px-3 max-[560px]:h-[49px] max-[540px]:my-5";
const features =
  "m-0 grid list-none gap-[13px] border-t border-(--border-default) p-0 pt-[22px] [&_li]:flex [&_li]:items-start [&_li]:gap-2.5 [&_li]:text-[15px]";
const tick = "mt-0.5 flex-none text-primary";

export function PricingPage() {
  const t = useTranslations("pricing");
  // The pre-rendered page shows the default view; a `?billing=` link switches it on load, and
  // the visitor's own choice wins from then on.
  const fromUrl = useSyncExternalStore(subscribeNothing, readInterval, () => defaultInterval);
  const [chosen, setChosen] = useState<Interval | null>(null);
  const interval = chosen ?? fromUrl;
  const [status, setStatus] = useState("");
  const bestSaving = Math.max(...paidPlans.map((p) => yearlyDeal(p).percent));

  function choose(next: Interval) {
    setChosen(next);
    // Screen readers hear the new prices, since the cards change in place.
    setStatus(
      [
        t(next === "year" ? "status.yearly" : "status.monthly"),
        ...paidPlans.map((plan) =>
          next === "year"
            ? t("status.planYearly", {
                tier: t(`${plan.tier}.name`),
                price: usd(yearlyDeal(plan).perMonth),
                total: usd(plan.yearly),
              })
            : t("status.plan", { tier: t(`${plan.tier}.name`), price: usd(plan.monthly) }),
        ),
      ].join(". "),
    );
    const url = new URL(location.href);
    url.searchParams.set("billing", next === "year" ? "yearly" : "monthly");
    history.replaceState(null, "", url);
  }

  return (
    <>
      <Header />
      <main className="relative isolate">
        {/* Dot grid behind the intro and the plans, fading out at both ends. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(var(--text-muted)_.8px,transparent_1px)] bg-size-[18px_18px] bg-center opacity-[.26] mask-[linear-gradient(transparent,black_52%,transparent)]"
        />
        <section className="px-[5%] pt-[67px] pb-[44px] text-center max-[900px]:px-[4%] max-[900px]:pt-12 max-[900px]:pb-8">
          <h1 className="m-0 mb-[19px] text-[clamp(50px,5.3vw,84px)] leading-[1.14] tracking-[-0.035em] max-[900px]:text-[clamp(40px,7.8vw,57px)] max-[540px]:text-[11vw]">
            {t.rich("title", {
              em: (chunks) => (
                <em className={cn(gradientText, "whitespace-nowrap max-[900px]:block")}>
                  {chunks}
                </em>
              ),
            })}
          </h1>
          <p className="text-[clamp(17px,1.35vw,21px)] max-[540px]:mx-auto max-[540px]:max-w-[350px] max-[540px]:text-base">
            {t("subtitle")}
          </p>
          <div
            role="group"
            aria-label={t("interval.label")}
            className="mt-[31px] inline-flex items-center rounded-[40px] border border-(--border-default) bg-(--surface-card) p-[5px] dark:bg-(--color-navy-850)"
          >
            {(["month", "year"] as const).map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={interval === value}
                onClick={() => choose(value)}
                className="flex h-[42px] items-center justify-center gap-2.5 rounded-[30px] px-[19px] text-[15px] font-medium text-muted-foreground transition-colors first:px-[26px] hover:text-foreground aria-pressed:bg-(--surface-elevated) aria-pressed:text-foreground aria-pressed:shadow-[0_1px_6px_color-mix(in_srgb,var(--color-navy-850)_14%,transparent)] dark:aria-pressed:bg-(--surface-card) max-[540px]:gap-1.5 max-[540px]:px-3 max-[540px]:text-sm max-[540px]:first:px-3"
              >
                {t(value === "month" ? "interval.monthly" : "interval.yearly")}
                {value === "year" && (
                  <span className={cn(dealPill, "max-[540px]:px-[7px] max-[540px]:text-[11px]")}>
                    {t("interval.saveUpTo", { percent: String(bestSaving) })}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="sr-only" role="status">
            {status}
          </div>
        </section>

        <section
          aria-label={t("plansLabel")}
          className={cn(
            wrap,
            "grid grid-cols-3 gap-5 max-[1100px]:w-[94%] max-[1100px]:gap-3.5 max-[900px]:w-[90%] max-[900px]:max-w-[560px] max-[900px]:grid-cols-1 max-[900px]:gap-6",
          )}
        >
          <FreeCard />
          {paidPlans.map((plan) => (
            <PaidCard key={plan.tier} plan={plan} interval={interval} />
          ))}
        </section>

        <section
          className={cn(
            wrap,
            "mt-6 flex items-center gap-7 rounded-[26px] bg-(--surface-elevated) bg-[linear-gradient(120deg,color-mix(in_srgb,var(--color-brand-teal)_9%,transparent),color-mix(in_srgb,var(--color-brand-purple)_10%,transparent))] px-[38px] py-8 dark:bg-(--surface-card) max-[900px]:max-w-[560px] max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-[18px] max-[900px]:p-7 max-[540px]:p-[23px]",
          )}
        >
          <img className="w-[82px]" src="/media/1-160.webp" width="160" height="160" alt="" />
          <div>
            <h2 className={cn(planName, "text-[25px]")}>{t("enterprise.name")}</h2>
            <p className="max-w-[630px] text-base">{t("enterprise.body")}</p>
          </div>
          <Button asChild className="ms-auto max-[900px]:m-0 max-[900px]:w-full">
            <a href={FOUNDER_CALL_URL}>
              {t("enterprise.cta")} <Icon name="up" />
            </a>
          </Button>
        </section>

        <p
          className={cn(
            wrap,
            "mt-[26px] max-w-[760px] text-center text-sm max-[900px]:max-w-[540px]",
          )}
        >
          {t("note")}
        </p>

        <Compare />
        <PricingFaq />
      </main>
      <Footer className="border-t border-border" />
    </>
  );
}

function Amount({ price, children }: { price: string; children?: ReactNode }) {
  const t = useTranslations("pricing");
  return (
    <div className="mt-[38px] flex flex-wrap items-baseline gap-1 max-[900px]:mt-[26px]">
      <strong className="font-heading text-[clamp(47px,4vw,62px)] leading-[1.15] font-semibold tracking-[-0.045em] text-foreground">
        {price}
      </strong>
      <span className="text-muted-foreground">{t("perMonth")}</span>
      {children}
    </div>
  );
}

function FreeCard() {
  const t = useTranslations("pricing");
  return (
    <article className={cn(card, "[--hue:var(--color-brand-blue)]")}>
      <img className={art} src="/media/3-160.webp" width="160" height="160" alt="" />
      <h2 className={planName}>{t("free.name")}</h2>
      <p className="text-base">{t("free.tagline")}</p>
      <Amount price={usd(0)} />
      <p className="mt-[7px] text-sm max-[1100px]:text-[13px]">{t("free.charge")}</p>
      <Button asChild variant="outline" className={planButton}>
        <a href={`${APP_URL}/signup`}>
          {t("free.cta")} <Icon name="right" />
        </a>
      </Button>
      <ul className={features}>
        <li>
          <Icon name="check" className={tick} />
          {t("free.features.agents", { count: String(freeAgents.length) })}
        </li>
        <li>
          <Icon name="check" className={tick} />
          {t("free.features.noCard")}
        </li>
        <li>
          <Icon name="check" className={tick} />
          {t("free.features.encrypted")}
        </li>
      </ul>
    </article>
  );
}

function PaidCard({ plan, interval }: { plan: PaidPlan; interval: Interval }) {
  const t = useTranslations("pricing");
  const { list } = useAgentNames();
  const deal = yearlyDeal(plan);
  const yearly = interval === "year";
  const next = encodeURIComponent(`/app/billing?interval=${interval}`);
  const pro = plan.tier === "pro";
  const items = pro
    ? [
        t("pro.features.free"),
        t("pro.features.full", { count: String(agents.length) }),
        list(proAgents),
      ]
    : [
        t("max.features.pro"),
        t("max.features.learning"),
        t("max.features.scheduled"),
        t("max.features.experts"),
      ];
  return (
    <article
      className={cn(
        card,
        pro
          ? "border-(--color-brand-purple) shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-brand-purple)_11%,transparent),0_14px_40px_color-mix(in_srgb,var(--color-brand-purple)_10%,transparent)] [--hue:var(--color-brand-purple)]"
          : "[--hue:var(--color-accent-amber)]",
      )}
    >
      <img
        className={cn(art, pro ? "[animation-delay:-2s]" : "[animation-delay:-4s]")}
        src={`/media/${plan.art}-160.webp`}
        width="160"
        height="160"
        alt=""
      />
      <h2 className={planName}>{t(`${plan.tier}.name`)}</h2>
      <p className="text-base">{t("seats", { count: String(plan.seats) })}</p>
      <Amount price={usd(yearly ? deal.perMonth : plan.monthly)}>
        {yearly && (
          <>
            <del className="ms-2.5 me-1.5 text-muted-foreground max-[1100px]:mx-[3px]">
              {usd(plan.monthly)}
            </del>
            <small className={cn(dealPill, "self-center")}>
              {t("savePercent", { percent: String(deal.percent) })}
            </small>
          </>
        )}
      </Amount>
      <p className="mt-[7px] text-sm max-[1100px]:text-[13px]">
        {yearly
          ? t("billedYearly", { total: usd(plan.yearly), saving: usd(deal.saving) })
          : t("billedMonthly")}
      </p>
      <Button asChild variant={pro ? "default" : "outline"} className={planButton}>
        <a href={`${APP_URL}/signup?next=${next}`}>
          {t("ctaTrial", { days: String(plan.trialDays) })} <Icon name="right" />
        </a>
      </Button>
      <ul className={features}>
        {items.map((text) => (
          <li key={text}>
            <Icon name="check" className={tick} />
            {text}
          </li>
        ))}
      </ul>
    </article>
  );
}

const cellBase =
  "border-b border-border px-2.5 py-[17px] text-center font-normal first:w-[40%] first:text-start max-[540px]:px-[3px] max-[540px]:py-3 max-[540px]:first:w-[37%]";
const rowHover = "hover:bg-(--surface-card) dark:hover:bg-(--color-navy-850)";

function Mark({ included }: { included: boolean }) {
  const t = useTranslations("pricing.compare.values");
  return (
    <>
      <span
        aria-hidden="true"
        className={included ? "text-[19px] text-primary" : "text-muted-foreground"}
      >
        {included ? "✓" : "—"}
      </span>
      <span className="sr-only">{t(included ? "included" : "unavailable")}</span>
    </>
  );
}

function Compare() {
  const t = useTranslations("pricing");
  const tValues = useTranslations("pricing.compare.values");
  const { sorted } = useAgentNames();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const cell = (c: Cell) =>
    typeof c === "boolean" ? <Mark included={c} /> : tValues(c[0], { value: String(c[1]) });

  return (
    <section id="comparison" className={cn(wrap, "max-w-[960px] py-[106px] max-[900px]:py-[75px]")}>
      <Badge variant="eyebrow">{t("compare.eyebrow")}</Badge>
      <h2 className="text-[clamp(38px,4vw,58px)]">{t("compare.title")}</h2>
      <table className="w-full table-fixed border-separate border-spacing-0 text-base max-[540px]:text-[13px]">
        <caption className="sr-only">{t("compare.caption")}</caption>
        <thead>
          <tr>
            {[t("compare.workspace"), t("free.name"), t("pro.name"), t("max.name")].map((label) => (
              <th
                key={label}
                scope="col"
                className={cn(
                  cellBase,
                  "sticky top-(--bar-bottom) z-1 bg-(--surface-card) text-lg font-semibold first:rounded-s-[14px] last:rounded-e-[14px] dark:bg-(--color-navy-850) max-[540px]:text-[13px]",
                )}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows.map((row) => (
            <tr key={row.key} className={rowHover}>
              <th scope="row" className={cellBase}>
                {t(`compare.rows.${row.key}`)}
              </th>
              {row.cells.map((c, i) => (
                <td key={i} className={cellBase}>
                  {cell(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tbody>
          <tr className={rowHover}>
            <th colSpan={4} className={cellBase}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="agent-rows"
                onClick={() => setOpen((o) => !o)}
                className="flex w-full items-center justify-between font-semibold text-primary"
              >
                {t("compare.allAgents", { count: String(agents.length) })}
                <Icon name="down" className={cn("transition-transform", open && "rotate-180")} />
              </button>
            </th>
          </tr>
        </tbody>
        <tbody id="agent-rows" hidden={!open}>
          {sorted.map((a) => (
            <tr key={a.slug} className={rowHover}>
              <th scope="row" className={cellBase}>
                <a href={guideHref(locale, a.slug)}>
                  {a.name} <Icon name="up" className="w-[.95em]" />
                </a>
              </th>
              <td className={cellBase}>
                {freeAgents.includes(a.slug) ? tValues("basic") : <Mark included={false} />}
              </td>
              <td className={cellBase}>{tValues("full")}</td>
              <td className={cellBase}>{tValues("full")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const faqKeys = ["perAgent", "free", "yearly", "cancel", "seats"] as const;

function PricingFaq() {
  const t = useTranslations("pricing.faq");
  const { list } = useAgentNames();
  const [pro, max] = paidPlans;
  const values = {
    count: String(freeAgents.length),
    proAgents: list(proAgents),
    proYearly: usd(pro.yearly),
    proSaving: usd(yearlyDeal(pro).saving),
    maxYearly: usd(max.yearly),
    maxSaving: usd(yearlyDeal(max).saving),
    seats: String(max.seats),
  };
  return (
    <section id="faq" className={cn(wrap, block, "max-w-[820px]")}>
      <h2 className="text-[clamp(38px,4vw,58px)]">{t("title")}</h2>
      <Accordion type="single" collapsible>
        {faqKeys.map((key) => (
          <AccordionItem key={key} value={key}>
            <AccordionTrigger>{t(`${key}.question`, values)}</AccordionTrigger>
            <AccordionContent className="[&_a]:underline">
              <p>
                {t.rich(`${key}.answer`, {
                  ...values,
                  link: (chunks) => <a href={FOUNDER_CALL_URL}>{chunks}</a>,
                })}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
