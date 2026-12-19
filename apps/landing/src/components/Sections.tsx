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
import { useLocale, useTranslations } from "use-intl";
import { APP_URL, FOUNDER_CALL_URL, agents, type IconName } from "../data";
import { guideHref } from "../lib/guides";
import { formatDate, localePath } from "../i18n";
import { anchor, block, buttonRow, textLink, wrap } from "../lib/layout";
import { Icon } from "./Icon";
import { scrollToTop } from "../lib/scroll";

/** Small grey caption used inside cards. */
const caption = "block font-normal tracking-normal text-muted-foreground";

/** Line breaks marked `<br></br>` in the locale files. */
const br = () => <br />;

const activity = [
  { art: 0, slug: "growth-officer" },
  { art: 4, slug: "brand-radar" },
  { art: 1, slug: "ceo-brain" },
  { art: 4, slug: "candidate-screen" },
  { art: 2, slug: "sales-officer" },
] as const;

const stats = [
  ["14", "agents"],
  ["9", "departments"],
  ["2", "languages"],
  ["1", "workspace"],
] as const;

export function Overview({ onStartTour }: { onStartTour: () => void }) {
  const t = useTranslations("overview");
  const tAgents = useTranslations("agents");
  return (
    <>
      <section
        className={cn(
          wrap,
          block,
          anchor,
          "grid grid-cols-[1fr_1.2fr] items-start gap-[7%] border-t border-border max-[950px]:grid-cols-2 max-[950px]:gap-[4%] max-[780px]:grid-cols-1 max-[780px]:gap-9",
        )}
        id="overview"
      >
        <div>
          <Badge variant="eyebrow">{t("eyebrow")}</Badge>
          <h2 className="mb-[22px]">{t.rich("title", { br })}</h2>
          <p>{t("body")}</p>
          <ul className="my-[26px]">
            {(["connect", "trace", "approve"] as const).map((key) => (
              <li key={key} className="my-3 flex gap-3 before:text-brand before:content-['✓']">
                {t(`points.${key}`)}
              </li>
            ))}
          </ul>
          <Button onClick={onStartTour}>
            {t("tryTask")} <Icon name="right" />
          </Button>
        </div>
        <div className="rounded-[28px] bg-wash px-[7%] pt-[7%] pb-[3%] max-[950px]:p-[4%]">
          <div className="reveal overflow-hidden rounded-[18px] bg-popover text-sm shadow-[0_14px_40px_rgb(22_24_55/.08)] dark:border dark:border-(--border-default) dark:shadow-[0_24px_60px_rgb(0_0_0/.4)]">
            <div className="flex items-center justify-between bg-muted px-[5%] py-3 text-xs text-muted-foreground">
              <span className="text-[9px] text-(--color-brand-purple)">● ● ●</span>{" "}
              <span dir="ltr">app.revent.store/app</span> <span>{t("mock.role")}</span>
            </div>
            <div className="px-[7%] py-[5%] max-[520px]:p-[5%]">
              <small className={caption}>{t("mock.workspace")}</small>
              <h3 className="max-[520px]:text-xl">{t("mock.greeting")}</h3>
              <div className="my-[15px] flex items-stretch gap-2.5">
                <div className="flex-[1.5] rounded-xl bg-[color-mix(in_srgb,var(--color-brand-purple)_12%,var(--surface-base))] p-3">
                  <small className={caption}>{t("mock.attention")}</small>
                  <strong className="text-[17px] font-medium tracking-[-0.01em] max-[520px]:text-[15px]">
                    {t("mock.drafts")}
                  </strong>
                  <small className={caption}>{tAgents("growth-officer.name")}</small>
                </div>
                <div className="flex-1 rounded-xl bg-muted p-3">
                  <small className={caption}>{t("mock.installed")}</small>
                  <strong className="text-[17px] font-medium tracking-[-0.01em] max-[520px]:text-[15px]">
                    8
                  </strong>
                </div>
              </div>
              <strong>{t("mock.activity")}</strong>
              {activity.map((a) => (
                <div
                  className="flex items-center gap-2.5 border-t border-border py-[9px] font-medium max-[520px]:text-[13px]"
                  key={a.slug}
                >
                  <img
                    className="w-8 max-[520px]:w-[26px]"
                    width="160"
                    height="160"
                    src={`/media/${a.art}-160.webp`}
                    alt=""
                  />
                  <div>
                    {tAgents(`${a.slug}.name`)}
                    <small className={caption}>{t(`activity.${a.slug}.text`)}</small>
                  </div>
                  <small className={cn(caption, "ms-auto")}>{t(`activity.${a.slug}.time`)}</small>
                </div>
              ))}
            </div>
          </div>
          <small className={cn(caption, "pt-[4%] text-center")}>{t("mock.caption")}</small>
        </div>
      </section>
      <div
        className={cn(
          wrap,
          "mb-[90px] flex items-center max-[780px]:mb-[58px] max-[520px]:grid max-[520px]:grid-cols-2 max-[520px]:gap-y-[25px]",
        )}
      >
        {stats.map(([value, key]) => (
          <div
            key={key}
            className="flex-1 text-center font-heading text-[clamp(42px,5vw,70px)] leading-[1.15] font-medium tracking-[-0.035em] not-first:border-s not-first:border-border max-[520px]:nth-3:border-0"
          >
            {value}
            <small className={cn(caption, "pt-2.5 text-base max-[780px]:text-[13px]")}>
              {t(`stats.${key}`)}
            </small>
          </div>
        ))}
      </div>
    </>
  );
}

export function Tour() {
  const t = useTranslations("tour");
  const locale = useLocale();
  const tour = `/media/tour/${locale}`;
  // Media is cached for a month. Keep both themes and their captions on the same narration.
  const revision = locale === "en" ? "?v=take-a" : "";
  return (
    <section id="tour" className={cn(wrap, block, anchor, "pb-16 text-center max-[780px]:pb-5")}>
      <Badge variant="eyebrow" className="justify-center">
        {t("eyebrow")}
      </Badge>
      <h2>{t("title")}</h2>
      <video
        className="mx-auto aspect-video w-full max-w-[1010px] rounded-3xl bg-night shadow-[0_24px_60px_rgb(22_24_55/.14)] max-[780px]:rounded-xl"
        controls
        playsInline
        preload="none"
        aria-label={t("label")}
        poster={`${tour}-light.jpg`}
        src={`${tour}-light.mp4${revision}`}
        data-dark-poster={`${tour}-dark.jpg`}
        data-dark-src={`${tour}-dark.mp4${revision}`}
      >
        <track
          kind="captions"
          src={`${tour}.vtt${revision}`}
          srcLang={locale}
          label={locale === "ar" ? "العربية" : "English"}
        />
        {t("fallback")}
      </video>
    </section>
  );
}

export function Language() {
  const t = useTranslations("language");
  const locale = useLocale();
  const tAgents = useTranslations("agents");
  return (
    <section
      className={cn(
        wrap,
        block,
        "grid grid-cols-[1fr_1.15fr] items-center gap-[9%] border-t border-border max-[950px]:gap-[5%] max-[780px]:grid-cols-1 max-[780px]:gap-8",
      )}
    >
      <div className="relative grid min-h-[490px] place-items-center content-center gap-6 rounded-[30px] bg-secondary p-[8%] max-[780px]:min-h-[400px]">
        <div className="flex items-center justify-center gap-3 text-[21px] font-medium">
          <img src="/media/3-160.webp" width="58" height="58" alt="" />
          {tAgents("customer-copilot.name")}
        </div>
        {/*
          A sample conversation, the same in both page languages: an English question and an
          Arabic reply. Each bubble follows the page direction; only its text sets its own.
        */}
        <p className="justify-self-start rounded-[22px] rounded-es-[4px] bg-popover px-[18px] py-3.5 text-foreground dark:border dark:border-(--border-default)">
          <span className="block" lang="en" dir="ltr">
            When will my order arrive?
          </span>
        </p>
        <p className="justify-self-end rounded-[22px] rounded-ee-[4px] bg-(--color-navy-850) px-[18px] py-3.5 font-(family-name:--font-arabic) leading-[1.7] tracking-normal text-white dark:bg-(--color-brand-indigo)">
          <span className="block" lang="ar" dir="rtl">
            سيصل طلبك غدًا قبل الساعة الخامسة مساءً.
          </span>
        </p>
        <small className="flex items-center justify-center gap-2">
          <Icon name="check" /> {t("ready")}
        </small>
      </div>
      <div>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h2>{t.rich("title", { br })}</h2>
        <p>{t("body")}</p>
        <a className={textLink} href={`${localePath(locale, "/")}#agents`}>
          {t("link")} <Icon name="right" />
        </a>
      </div>
    </section>
  );
}

const trustCards = [
  { icon: "sales", key: "numbers" },
  { icon: "check", key: "approval" },
  { icon: "exec", key: "privacy" },
  { icon: "support", key: "region" },
  { icon: "hr", key: "access" },
  { icon: "search", key: "sources" },
] as const satisfies readonly { icon: IconName; key: string }[];

export function Trust() {
  const t = useTranslations("trust");
  const locale = useLocale();
  return (
    <section className="bg-night text-white">
      <div className={cn(wrap, block)}>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h2 className="mb-[22px]">{t.rich("title", { br })}</h2>
        <div className="my-14 grid grid-cols-3 gap-x-[5%] gap-y-12 max-[950px]:grid-cols-2 max-[520px]:my-8 max-[520px]:grid-cols-1 max-[520px]:gap-[22px]">
          {trustCards.map((c) => (
            <article
              key={c.key}
              className="reveal border-t border-night-line pt-7 max-[520px]:pt-5"
            >
              <Icon
                name={c.icon}
                className="mb-5 text-2xl text-sky max-[520px]:float-start max-[520px]:mt-[3px] max-[520px]:me-3 max-[520px]:mb-0 max-[520px]:text-[19px]"
              />
              <h3 className="max-[520px]:text-[21px]">{t(`cards.${c.key}.title`)}</h3>
              <p className="mt-2 text-base text-on-night max-[520px]:clear-both">
                {t(`cards.${c.key}.text`)}
              </p>
            </article>
          ))}
        </div>
        <a className={cn(textLink, "hover:text-sky")} href={localePath(locale, "/security")}>
          {t("link")} <Icon name="up" />
        </a>
      </div>
    </section>
  );
}

type ToolLabel = "driveSheets" | "embed" | "chat" | "x" | "supplier";

/** Connectors. Brand names stay as they are; `label` names a translated one. */
const toolList: (({ name: string } | { label: ToolLabel }) &
  ({ logo: string } | { icon: IconName }))[] = [
  { name: "Slack", logo: "slack" },
  { name: "Gmail", logo: "gmail" },
  { name: "Google Search Console", logo: "google" },
  { name: "Google Analytics 4", logo: "google" },
  { label: "driveSheets", logo: "drive" },
  { name: "Google Calendar", logo: "calendar" },
  { name: "Telegram", logo: "telegram" },
  { label: "embed", icon: "up" },
  { label: "chat", icon: "support" },
  { name: "LinkedIn", logo: "linkedin" },
  { name: "Meta", logo: "meta_facebook" },
  { name: "Instagram", logo: "meta_instagram" },
  { label: "x", logo: "x" },
  { name: "Google Ads", logo: "google_ads" },
  { name: "Meta Ads", logo: "meta_ads" },
  { label: "supplier", icon: "hr" },
  { name: "Fireflies", icon: "pulse" },
];

const toolIcon = "size-[26px] object-contain max-[780px]:size-5";

export function Integrations() {
  const t = useTranslations("integrations");
  return (
    <section className={cn(wrap, block, anchor, "text-center")} id="integrations">
      <Badge variant="eyebrow" className="justify-center">
        {t("eyebrow")}
      </Badge>
      <h2 className="mb-[22px]">{t("title")}</h2>
      <p className="mx-auto max-w-[620px]">{t("body")}</p>
      <div className="mx-auto my-10 flex max-w-[960px] flex-wrap items-center justify-center gap-3 max-[780px]:gap-[7px]">
        {toolList.map((tool) => {
          const label = "name" in tool ? tool.name : t(`tools.${tool.label}`);
          return (
            <span
              key={label}
              className="reveal flex items-center gap-2.5 rounded-[18px] border border-border bg-muted px-5 py-[13px] transition-transform duration-300 hover:[transform:translateY(-4px)] max-[780px]:p-2.5 max-[780px]:text-sm"
            >
              {"logo" in tool ? (
                <img
                  className={cn(toolIcon, "dark:rounded-md dark:bg-white dark:p-[3px]")}
                  alt=""
                  width="26"
                  height="26"
                  src={`/media/tools/${tool.logo}.svg`}
                />
              ) : (
                <Icon name={tool.icon} className={toolIcon} />
              )}
              {label}
            </span>
          );
        })}
      </div>
      <a className={cn(textLink, "justify-center")} href="#agents">
        {t("link")} <Icon name="right" />
      </a>
    </section>
  );
}

export function Brief() {
  const t = useTranslations("brief");
  return (
    <section
      className={cn(
        wrap,
        "flex items-center justify-between gap-6 rounded-[26px] bg-secondary p-11 dark:border dark:border-border dark:bg-popover max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-3 max-[780px]:p-[25px] max-[520px]:p-5",
      )}
      id="brief"
    >
      <div>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h3>{t("title")}</h3>
        <p className="mt-2 text-base">{t("body")}</p>
      </div>
      <div
        className={cn(
          buttonRow,
          "mt-0 flex-wrap max-[950px]:flex-col max-[780px]:flex-row max-[780px]:justify-start",
        )}
      >
        <Button asChild variant="outline" className="max-[560px]:px-3">
          <a download="Revent-EN.pdf" href="/media/revent-ai-lab-one-pager-en.pdf" hrefLang="en">
            {t("english")}
          </a>
        </Button>
        <Button asChild variant="outline" className="max-[560px]:px-3">
          <a download="Revent-AR.pdf" href="/media/revent-ai-lab-one-pager-ar.pdf" hrefLang="ar">
            {t("arabic")}
          </a>
        </Button>
      </div>
    </section>
  );
}

const releases = [
  { week: "2026-W46", date: "2026-11-25" },
  { week: "2026-W45", date: "2026-11-16" },
  { week: "2026-W44", date: "2026-11-05" },
  { week: "2026-W43", date: "2026-10-28" },
] as const;

export function Updates() {
  const t = useTranslations("updates");
  const locale = useLocale();
  return (
    <section id="updates" className={cn(wrap, block, anchor)}>
      <Badge variant="eyebrow">{t("eyebrow")}</Badge>
      <h2>{t("title")}</h2>
      {releases.map((r) => (
        <a
          className="flex items-center gap-[5%] border-t border-border py-8 transition-colors duration-[250ms] hover:bg-muted max-[780px]:relative max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-3 max-[780px]:px-0 max-[780px]:py-[25px]"
          key={r.week}
          href={`${APP_URL}/changelog#${r.week}`}
        >
          <time className="min-w-[120px] text-muted-foreground" dateTime={r.date}>
            {formatDate(locale, r.date)}
          </time>
          <div className="max-w-[780px]">
            <h3>{t(`releases.${r.week}.title`)}</h3>
            <p className="mt-2 text-base">{t(`releases.${r.week}.text`)}</p>
          </div>
          <Icon
            name="up"
            className="ms-auto shrink-0 max-[780px]:absolute max-[780px]:end-[5px] max-[780px]:top-[26px]"
          />
        </a>
      ))}
      <a className={textLink} href={`${APP_URL}/changelog`}>
        {t("viewAll")} <Icon name="right" />
      </a>
    </section>
  );
}

const founders = [
  { src: "dhananjay", key: "dhananjay" },
  { src: "baldeep", key: "baldeep" },
] as const;

export function Founders() {
  const t = useTranslations("founders");
  return (
    <section className="bg-wash py-[88px] max-[520px]:py-14">
      <div
        className={cn(
          wrap,
          "grid grid-cols-[1fr_1.2fr] items-center gap-[7%] max-[950px]:grid-cols-2 max-[950px]:gap-[4%] max-[780px]:grid-cols-1 max-[780px]:gap-9",
        )}
      >
        <div>
          <Badge variant="eyebrow">{t("eyebrow")}</Badge>
          <h2 className="mb-[22px]">{t("title")}</h2>
          <p>{t("body")}</p>
          <Button asChild className="mt-7 w-fit">
            <a href={FOUNDER_CALL_URL}>
              {t("book")} <Icon name="up" />
            </a>
          </Button>
        </div>
        <div className="flex items-center justify-center gap-[7%] text-center font-medium max-[520px]:gap-3 max-[520px]:text-sm">
          {founders.map((p) => (
            <div key={p.src} className="reveal max-[520px]:flex-1">
              <img
                className="mx-auto mb-[15px] block aspect-square w-[clamp(110px,14vw,185px)] rounded-full object-cover max-[520px]:w-[min(32vw,140px)]"
                src={`/media/${p.src}.jpg`}
                width="400"
                height="400"
                alt=""
              />
              {t(`people.${p.key}`)}
              <small className={caption}>{t("role")}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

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

export function End() {
  const t = useTranslations("end");
  return (
    <section className="relative overflow-hidden bg-wash-soft py-[110px] text-center max-[780px]:py-[75px]">
      <img
        className="absolute top-[5%] -left-[10%] w-1/4 animate-float-slow"
        src="/media/1-320.webp"
        width="320"
        height="320"
        alt=""
      />
      <img
        className="absolute right-[-10%] bottom-[3%] w-1/4 animate-float-slow"
        src="/media/0-320.webp"
        width="320"
        height="320"
        alt=""
      />
      <h2 className="text-[min(5vw,78px)] max-[780px]:mx-auto max-[780px]:mb-0 max-[780px]:max-w-[72%] max-[780px]:text-[42px]">
        {t("title")}
      </h2>
      <div className={buttonRow}>
        <Button asChild>
          <a href={`${APP_URL}/signup`}>
            {t("getStarted")} <Icon name="right" />
          </a>
        </Button>
        <Button asChild variant="outline">
          <a href={FOUNDER_CALL_URL}>{t("talk")}</a>
        </Button>
      </div>
    </section>
  );
}

const footerLinks = [
  "pricing",
  "changelog",
  "security",
  "privacy",
  "terms",
  "custom-agents",
  "partners",
] as const;

/** Footer pages the landing serves itself; the rest are still the app's. */
const onLanding: string[] = [
  "pricing",
  "privacy",
  "terms",
  "security",
  "partners",
  "custom-agents",
];

export function Directory() {
  const t = useTranslations("directory");
  const tAgents = useTranslations("agents");
  const locale = useLocale();
  // Sorted by name in the page's language.
  const guides = agents
    .map((a) => ({ slug: a.slug, name: tAgents(`${a.slug}.name`) }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  return (
    <div className={cn(wrap, "border-b border-border py-14")}>
      <h3>{t("title")}</h3>
      <div className="mt-6 grid grid-cols-4 gap-3.5 text-[15px] text-muted-foreground max-[950px]:grid-cols-3 max-[780px]:grid-cols-2 max-[520px]:text-sm">
        {guides.map((a) => (
          <a key={a.slug} href={guideHref(locale, a.slug)}>
            {a.name}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Footer({ className }: { className?: string }) {
  const t = useTranslations("footer");
  const tCommon = useTranslations("common");
  const locale = useLocale();
  return (
    <footer
      className={cn(
        wrap,
        "flex flex-wrap items-center justify-center gap-[18px] py-[42px] text-sm max-[560px]:gap-[15px]",
        className,
      )}
    >
      <a
        className="me-auto flex items-center justify-center max-[780px]:w-full"
        href={localePath(locale)}
        onClick={scrollToTop}
      >
        <img
          className="h-auto w-[123px] dark:hidden"
          src="/media/revent-lab-logo.svg"
          width="123"
          height="26"
          alt={tCommon("logoAlt")}
        />
        <img
          className="hidden h-auto w-[123px] dark:block"
          src="/media/revent-lab-logo-dark.svg"
          width="123"
          height="26"
          alt={tCommon("logoAlt")}
        />
      </a>
      {footerLinks.map((path) => (
        <a
          key={path}
          href={onLanding.includes(path) ? localePath(locale, `/${path}`) : `${APP_URL}/${path}`}
        >
          {t(`links.${path}`)}
        </a>
      ))}
      <small className="max-[560px]:w-full max-[560px]:text-center">{t("copyright")}</small>
    </footer>
  );
}
