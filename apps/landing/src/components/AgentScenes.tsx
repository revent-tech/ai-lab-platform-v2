import { useTranslations } from "use-intl";
import { cn } from "@repo/ui/lib/utils";
import { guideArt } from "../lib/guide-art";
import { Icon } from "./Icon";
import { sheet, accent, soft, StepLink, type Walkthrough } from "./MotionParts";

import { cue } from "./scene-timing";
const thin = "text-[2.55cqw] text-muted-foreground";
const title = "text-[3.7cqw] font-bold leading-tight";
const row = "flex items-center gap-[1.7cqw]";
const between = "flex items-center justify-between gap-[1cqw]";
const panel = cn(sheet, "absolute inset-x-[7%] top-[10%] p-[4cqw]");
const strip = cn(sheet, row, "px-[3.5cqw] py-[2.7cqw] font-medium");
const rule = "block h-[1.3cqw] rounded-full bg-(--border-default)";
const fill = "block h-full origin-left rounded-full bg-(--color-brand-purple) rtl:origin-right";
const iconBox = cn(
  accent,
  "grid size-[7cqw] shrink-0 place-items-center rounded-[2cqw] bg-secondary text-[3.5cqw]",
);
function Art({ id }: { id: number }) {
  return <img className="size-[8cqw] object-contain" src={`/media/${id}-160.webp`} alt="" />;
}

function Campaign({ select }: Walkthrough) {
  const t = useTranslations("motion.growth-officer");
  const [report, draft, calendar] = guideArt["growth-officer"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={report}
        className={cn(sheet, "absolute end-[6%] top-[9%] w-[38%] p-[3cqw]")}
      >
        <span className={thin}>{t("clicks")}</span>
        <span className={cn(between, "mt-[.6cqw]")}>
          <bdi className="text-[5cqw] font-bold">1,240</bdi>
          <bdi {...cue("pop", 4300)} className={accent}>
            ↗ 24%
          </bdi>
        </span>
        <svg viewBox="0 0 140 45" className="mt-[1cqw] w-full rtl:-scale-x-100" aria-hidden="true">
          <path
            {...cue("draw", 3000, 1800)}
            pathLength="1"
            strokeDasharray="1"
            fill="none"
            stroke="var(--color-brand-purple)"
            strokeWidth="4"
            strokeLinecap="round"
            d="M3 41L20 33Q25 30 32 33L45 35L64 20L82 26L100 13L113 17L136 4"
          />
        </svg>
      </StepLink>
      <StepLink
        select={select}
        index={draft}
        className={cn(sheet, "absolute start-[6%] top-[9%] w-[47%] p-[3cqw]")}
      >
        <span className={row}>
          <img
            src="/media/tools/meta_instagram.svg"
            alt=""
            className="size-[5cqw] rounded-[1cqw]"
          />
          <strong>{t("post")}</strong>
        </span>
        <span {...cue("type", 1650, 1250)} className="my-[2cqw] block font-medium">
          {t("draft")}
        </span>
        <span {...cue("rise", 2600)} className={cn(row, thin)}>
          <Icon name="check" />
          English · العربية
        </span>
      </StepLink>
      <StepLink select={select} index={calendar} className={cn(panel, "top-[48%]")}>
        <span className={between}>
          <strong className={title}>{t("title")}</strong>
          <Icon name="calendar" className={accent} />
        </span>
        <span className="my-[2.3cqw] grid grid-cols-5 gap-[1cqw]">
          {[6, 7, 8, 9, 10].map((day, i) => (
            <span
              key={day}
              {...cue("focus", 150 + i * 235)}
              className={cn(
                soft,
                "grid h-[9cqw] place-items-center rounded-[2cqw] text-[3.2cqw] font-medium",
                i === 2 && "bg-primary text-primary-foreground dark:bg-primary",
              )}
            >
              {day}
            </span>
          ))}
        </span>
        <span className={row}>
          <span className="size-[1.6cqw] rounded-full bg-(--color-brand-purple)" />
          {t("launch")}
        </span>
      </StepLink>
    </>
  );
}

function Candidates({ select }: Walkthrough) {
  const t = useTranslations("motion.candidate-screen");
  const [files, review, weights] = guideArt["candidate-screen"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={files}
        className="absolute start-[4%] top-[8%] h-[50%] w-[45%] rounded-[3cqw]"
      >
        {[-12, -5, 3].map((angle, i) => (
          <span
            key={angle}
            style={{ rotate: angle + "deg" }}
            aria-hidden={i !== 2}
            className={cn(sheet, "absolute inset-[9%] block p-[3cqw]")}
            {...cue("page", i * 340, 800)}
          >
            <span className={row}>
              <Art id={4} />
              <strong>{t("files")}</strong>
            </span>
            <span className="mt-[4cqw] grid gap-[2cqw]">
              {["100%", "72%", "90%", "56%"].map((w) => (
                <span key={w} className={rule} style={{ width: w }} />
              ))}
            </span>
          </span>
        ))}
      </StepLink>
      <div {...cue("rise", 3000)} className="absolute inset-x-[9%] top-[59%]">
        <StepLink select={select} index={review} className={cn(sheet, "block p-[3cqw]")}>
          <span className={cn(row, thin)}>
            <Icon name="search" />
            {t("evidence")}
          </span>
          <strong className="mt-[1cqw] block text-[3.4cqw]">{t("quote")}</strong>
        </StepLink>
      </div>
      <StepLink
        select={select}
        index={weights}
        className={cn(sheet, "absolute end-[5%] top-[16%] w-[48%] p-[3.4cqw]")}
      >
        <strong className={title}>{t("criteria")}</strong>
        {(["experience", "skills"] as const).map((k, i) => (
          <span key={k} className="mt-[3cqw] block">
            <span className={between}>
              {t(k)}
              <bdi>{i ? "40%" : "60%"}</bdi>
            </span>
            <span className="mt-[1cqw] block h-[2cqw] rounded-full bg-(--border-default)">
              <span
                {...cue("grow", 1400 + i * 550, 970)}
                style={{ width: i ? "40%" : "60%" }}
                className={cn(fill, i === 1 && "bg-(--color-accent-magenta)")}
              />
            </span>
          </span>
        ))}
      </StepLink>
    </>
  );
}

function Pulse({ select }: Walkthrough) {
  const t = useTranslations("motion.business-pulse");
  const [files, brief, plan] = guideArt["business-pulse"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={files}
        className={cn(sheet, "absolute start-[6%] top-[9%] w-[76%] overflow-hidden")}
      >
        <span className={cn(row, "p-[3cqw]")}>
          <img alt="" src="/media/tools/drive.svg" className="size-[5cqw]" />
          <strong className={title}>{t("sheet")}</strong>
        </span>
        {(["month", "last", "now"] as const).map((k, i) => (
          <span
            className={cn("grid grid-cols-2 border-t border-(--border-default)", i === 0 && soft)}
            key={k}
          >
            <span className="px-[3cqw] py-[2cqw]">{t(k)}</span>
            <span
              {...cue("slide", i * 420)}
              className={cn(
                "border-s border-(--border-default) px-[3cqw] py-[2cqw] font-medium",
                i === 2 && "bg-secondary ring-2 ring-inset ring-(--color-brand-teal)",
              )}
            >
              {i === 0 ? t("orders") : i === 1 ? "480" : "420"}
            </span>
          </span>
        ))}
      </StepLink>
      <div {...cue("pop", 1950)} className="absolute end-[5%] top-[50%] w-[75%]">
        <StepLink select={select} index={brief} className={cn(sheet, row, "p-[3cqw]")}>
          <span className={iconBox}>
            <Icon name="pulse" />
          </span>
          <strong className="text-[3.1cqw]">{t("drop")}</strong>
        </StepLink>
      </div>
      <div {...cue("slide", 3200, 850)} className="absolute start-[8%] top-[69%]">
        <StepLink
          select={select}
          index={plan}
          className={cn(
            row,
            "rounded-full bg-primary px-[3cqw] py-[2cqw] text-primary-foreground hover:text-primary-foreground",
          )}
        >
          <Icon name="right" />
          {t("survey")}
        </StepLink>
      </div>
    </>
  );
}

function Search({ select }: Walkthrough) {
  const t = useTranslations("motion.seo-war-room");
  const [baseline, fix, plan] = guideArt["seo-war-room"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={baseline}
        className={cn(panel, "top-[9%] rounded-full py-[2.5cqw]", row)}
      >
        <Icon name="search" className={accent} />
        <strong {...cue("type", 160, 1200)} className="text-[3.2cqw]">
          {t("query")}
        </strong>
      </StepLink>
      <StepLink select={select} index={fix} className={cn(panel, "top-[24%]")}>
        <span className={row}>
          <Art id={6} />
          <span>
            <bdi className="block">beans.example</bdi>
            <span className={thin}>{t("draft")}</span>
          </span>
        </span>
        <span className="relative my-[3cqw] block text-[3.65cqw] font-bold">
          <span
            {...cue("replace", 1050, 1600)}
            aria-hidden="true"
            className="absolute inset-0 text-muted-foreground opacity-0"
          >
            {t("old")}
          </span>
          <span {...cue("type", 2650, 1350)} className={cn(accent, "block")}>
            {t("new")}
          </span>
        </span>
        <span className={cn(between, thin, "border-t border-(--border-default) pt-[2.5cqw]")}>
          <span>
            {t("views")} <bdi className="font-bold text-foreground">8,400</bdi>
          </span>
          <span>
            {t("clicks")} <bdi className="font-bold text-foreground">168</bdi>
          </span>
        </span>
      </StepLink>
      <div {...cue("rise", 4200)} className="absolute end-[6%] bottom-[16%]">
        <StepLink select={select} index={plan} className={strip}>
          <Icon name="calendar" className={accent} />
          {t("plan")}
        </StepLink>
      </div>
    </>
  );
}

function Support({ select }: Walkthrough) {
  const t = useTranslations("motion.customer-copilot");
  const [library, reply, policy] = guideArt["customer-copilot"].steps;
  return (
    <div className={cn(panel, "top-[11%]")}>
      <StepLink
        select={select}
        index={library}
        className={cn(between, "rounded-lg border-b border-(--border-default) pb-[3cqw]")}
      >
        <span className={row}>
          <Art id={3} />
          <strong className={title}>{t("title")}</strong>
        </span>
        <span className={thin}>{t("library")}</span>
      </StepLink>
      <div
        {...cue("slide", 250)}
        className={cn(soft, "my-[3cqw] w-fit rounded-[3cqw] rounded-es-none p-[3cqw] text-[3cqw]")}
      >
        {t("question")}
      </div>
      <div className="relative">
        <div aria-hidden="true" className="absolute end-0 top-[2cqw] flex gap-[1cqw]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              {...cue("dots", 1000 + i * 180, 1550)}
              className="size-[2cqw] rounded-full bg-(--color-brand-blue) opacity-0"
            />
          ))}
        </div>
        <div {...cue("rise", 3000)} className="ms-auto w-fit">
          <StepLink
            select={select}
            index={reply}
            className="block rounded-[3cqw] rounded-ee-none bg-(--brand-subtle) p-[3cqw] text-[3cqw]"
          >
            <span className={cn(thin, "mb-[1cqw] block")}>{t("draft")}</span>
            {t("reply")}
          </StepLink>
        </div>
      </div>
      <div {...cue("rise", 1900)}>
        <StepLink
          select={select}
          index={policy}
          className={cn(row, accent, "mt-[4cqw] w-fit rounded-full text-[2.6cqw]")}
        >
          <Icon name="pages" />
          {t("source")}
          <Icon name="next" />
        </StepLink>
      </div>
    </div>
  );
}

function Traffic({ select }: Walkthrough) {
  const t = useTranslations("motion.business-dashboard");
  const [daily, site, insight] = guideArt["business-dashboard"].steps;
  return (
    <div className={cn(panel, "top-[8%] flex flex-col")}>
      <StepLink select={select} index={daily} className="order-2 block rounded-xl">
        <span className="my-[3cqw] grid grid-cols-2">
          {(["sessions", "clicks"] as const).map((key, i) => (
            <span key={key} {...cue("rise", i * 500)} className="grid gap-[.4cqw]">
              <span className={cn(row, thin)}>
                <span
                  className={cn(
                    "size-[1.5cqw] rounded-full",
                    i ? "bg-(--color-brand-teal)" : "bg-(--color-brand-blue)",
                  )}
                />
                {t(key)}
              </span>
              <strong className="text-[5cqw]">{i ? "760" : "3,200"}</strong>
            </span>
          ))}
        </span>
        <svg className="w-full rtl:-scale-x-100" viewBox="0 0 300 92" aria-hidden="true">
          {[10, 35, 60, 85].map((y) => (
            <path key={y} d={`M0 ${y}H300`} stroke="var(--border-default)" strokeDasharray="3 3" />
          ))}
          {[
            "M3 61L52 46L101 52L150 24L199 34L248 16L297 7",
            "M3 82L52 72L101 74L150 60L199 65L248 52L297 43",
          ].map((d, i) => (
            <path
              key={d}
              {...cue("draw", 700 + i * 800, 2300)}
              d={d}
              stroke={i ? "var(--color-brand-teal)" : "var(--color-brand-blue)"}
              strokeWidth="4"
              fill="none"
              pathLength="1"
              strokeDasharray="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      </StepLink>
      <StepLink
        select={select}
        index={site}
        className={cn(between, "order-1 rounded-lg border-b border-(--border-default) pb-[2.4cqw]")}
      >
        <strong className={cn(row, title)}>
          <Icon name="sales" className={accent} />
          {t("title")}
        </strong>
        <span className={thin}>{t("week")}</span>
      </StepLink>
      <div {...cue("rise", 3700)} className="order-3">
        <StepLink
          select={select}
          index={insight}
          className={cn(between, soft, "mt-[2.7cqw] rounded-[2cqw] p-[2.6cqw]")}
        >
          <span className={thin}>{t("top")}</span>
          <strong>{t("page")}</strong>
          <Icon name="up" />
        </StepLink>
      </div>
    </div>
  );
}

function Offer({ select }: Walkthrough) {
  const t = useTranslations("motion.offer-letter");
  const [templates, preview, details] = guideArt["offer-letter"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={templates}
        className={cn(
          sheet,
          row,
          "absolute start-[5%] top-[11%] z-10 rounded-full px-[3cqw] py-[1.8cqw]",
        )}
      >
        <Icon name="grid" className={accent} />
        {t("templates")}
      </StepLink>
      <div
        {...cue("page", 300, 1100)}
        className={cn(
          sheet,
          "absolute start-[16%] top-[9%] flex h-[72%] w-[68%] flex-col px-[5cqw] py-[4cqw]",
        )}
      >
        <div className={cn(row, "justify-end border-b border-(--border-default) pb-[2cqw]")}>
          <strong>{t("brand")}</strong>
          <Art id={1} />
        </div>
        <StepLink
          select={select}
          index={preview}
          className="order-2 mt-[4cqw] grid grid-cols-2 gap-[4cqw] rounded-lg"
        >
          {(["employer", "candidate"] as const).map((k, i) => (
            <span key={k} className={thin}>
              <span
                {...cue("grow", 3100 + i * 400)}
                className="mb-[1.5cqw] block h-px origin-left bg-(--text-secondary) rtl:origin-right"
              />
              {t(k)}
            </span>
          ))}
        </StepLink>
        <StepLink select={select} index={details} className="order-1 mt-[3cqw] block rounded-lg">
          <strong className="text-[4.3cqw]">{t("title")}</strong>
          <span {...cue("type", 1200, 1050)} className="my-[2cqw] block font-medium">
            {t("role")} · {t("location")}
          </span>
          <span {...cue("type", 2100, 840)} className={cn(between, thin)}>
            {t("start")}
            <b className="text-foreground">{t("date")}</b>
          </span>
          <span className="my-[3cqw] grid gap-[1.5cqw]">
            {[98, 87, 65].map((w, i) => (
              <span
                key={w}
                {...cue("grow", 2400 + i * 170)}
                style={{ width: w + "%" }}
                className={cn(rule, "origin-left rtl:origin-right")}
              />
            ))}
          </span>
        </StepLink>
      </div>
      <span
        {...cue("pop", 4250)}
        className={cn(
          strip,
          "pointer-events-none absolute end-[6%] bottom-[17%] bg-primary text-primary-foreground",
        )}
      >
        <Icon name="printer" />
        {t("ready")}
      </span>
    </>
  );
}

function Quotes({ select }: Walkthrough) {
  const t = useTranslations("motion.procurement-officer");
  const [request, compare, order] = guideArt["procurement-officer"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={request}
        className={cn(panel, between, "top-[8%] py-[3cqw]")}
      >
        <span className={cn(row, title)}>
          <Art id={6} />
          {t("request")}
        </span>
        <span className={thin}>
          {t("budget")} <bdi>6,000</bdi> {t("unit")}
        </span>
      </StepLink>
      <StepLink
        select={select}
        index={compare}
        className="absolute inset-x-[7%] top-[28%] grid grid-cols-2 gap-[3cqw] rounded-[3cqw]"
      >
        {(["a", "b"] as const).map((k, i) => (
          <span
            key={k}
            {...cue("slide", 400 + i * 620, 850)}
            className={cn(sheet, "p-[3.5cqw]", !i && "border-(--color-brand-teal)")}
          >
            <span className={between}>
              <strong>{t(k)}</strong>
              <Icon name="pages" className={accent} />
            </span>
            <span className="my-[3cqw] block text-[4.25cqw] font-bold">
              <bdi>{i ? "5,900" : "5,600"}</bdi> <span className={thin}>{t("unit")}</span>
            </span>
            <span className="block h-[2cqw] rounded-full bg-(--border-default)">
              <span
                {...cue("grow", 1800 + i * 200, 1300)}
                className={cn(
                  fill,
                  i ? "w-[98.33%] bg-(--color-brand-blue)" : "w-[93.33%] bg-(--color-brand-teal)",
                )}
              />
            </span>
          </span>
        ))}
      </StepLink>
      <div {...cue("rise", 3500, 22)} className="absolute inset-x-[12%] top-[63%]">
        <StepLink select={select} index={order} className={cn(sheet, row, "p-[2.7cqw]")}>
          <span className={iconBox}>
            <Icon name="pages" />
          </span>
          <span>
            <strong className="block">{t("order")}</strong>
            <span className={thin}>{t("diff")}</span>
          </span>
          <Icon className="ms-auto" name="next" />
        </StepLink>
      </div>
    </>
  );
}

function Ownership({ select }: Walkthrough) {
  const t = useTranslations("motion.cap-table-officer");
  const [check, round, owners] = guideArt["cap-table-officer"].steps;
  return (
    <div className={cn(panel, "top-[10%]")}>
      <StepLink select={select} index={check} className={cn(row, thin, "w-fit rounded-md")}>
        <Icon name="check" className={accent} />
        {t("total")}
      </StepLink>
      <StepLink select={select} index={round} className="mt-[2cqw] block rounded-xl">
        <span className={between}>
          <strong className={title}>{t("title")}</strong>
          <span className="rounded-full bg-secondary px-[2cqw] py-[1cqw] text-[2.45cqw]">
            + {t("round")}
          </span>
        </span>
        <span className="my-[3cqw] flex justify-evenly">
          {(["before", "after"] as const).map((k, i) => (
            <span key={k} className="grid justify-items-center gap-[1.6cqw]">
              <span className="relative grid size-[26cqw] place-items-center">
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 size-full -rotate-90"
                  viewBox="0 0 100 100"
                  fill="none"
                  strokeWidth="11"
                >
                  <circle cx="50" cy="50" r="41" stroke="var(--border-default)" />
                  <circle
                    {...cue("draw", i * 950, 1300)}
                    cx="50"
                    cy="50"
                    r="41"
                    stroke="var(--color-brand-blue)"
                    pathLength="1"
                    strokeDasharray="1"
                  />
                  {i === 1 && (
                    <circle
                      {...cue("expand", 2400, 1250)}
                      cx="50"
                      cy="50"
                      r="41"
                      stroke="var(--color-brand-teal)"
                      pathLength="100"
                      strokeDasharray="20 80"
                    />
                  )}
                </svg>
                <bdi {...cue("pop", i ? 3300 : 800)} className="text-[4.7cqw] font-bold">
                  {i ? "80%" : "100%"}
                </bdi>
              </span>
              <span className={thin}>{t(k)}</span>
            </span>
          ))}
        </span>
      </StepLink>
      <StepLink
        select={select}
        index={owners}
        className={cn(between, "rounded-lg border-t border-(--border-default) pt-[3cqw]")}
      >
        {(["founder", "investor"] as const).map((k, i) => (
          <span key={k} {...cue("rise", 3700 + i * 260)} className={row}>
            <span
              className={cn(
                "size-[2cqw] rounded-full",
                i ? "bg-(--color-brand-teal)" : "bg-(--color-brand-blue)",
              )}
            />
            {t(k)} <bdi className="font-bold">{i ? "20%" : "80%"}</bdi>
          </span>
        ))}
      </StepLink>
    </div>
  );
}

function Radar({ select }: Walkthrough) {
  const t = useTranslations("motion.brand-radar");
  const [sources, result, plan] = guideArt["brand-radar"].steps;
  return (
    <>
      <StepLink
        select={select}
        index={sources}
        className={cn(
          sheet,
          "absolute start-[6%] top-[10%] grid w-[52%] justify-items-center gap-[1.8cqw] p-[3.5cqw]",
        )}
      >
        <strong className={title}>{t("name")}</strong>
        <span className="relative grid size-[42cqw] place-items-center overflow-hidden rounded-full bg-(--color-navy-900)">
          {[32, 57, 80, 98].map((size) => (
            <span
              key={size}
              style={{ width: size + "%" }}
              className="absolute aspect-square rounded-full border border-(--color-brand-teal)/35"
            />
          ))}
          <span
            {...cue("turn", 0, 4600)}
            className="absolute inset-0 bg-[conic-gradient(from_270deg,transparent_0deg,var(--color-brand-teal)_89deg,transparent_90deg)] opacity-45"
          />
          {[
            [72, 24, 460],
            [73, 68, 1690],
            [24, 74, 2800],
            [31, 39, 3780],
            [43, 16, 4440],
          ].map(([x, y, delay]) => (
            <span
              key={x}
              style={{ left: x + "%", top: y + "%" }}
              {...cue("pop", delay!)}
              className="absolute size-[2.2cqw] rounded-full bg-(--color-accent-sky) shadow-[0_0_2cqw_var(--color-brand-teal)]"
            />
          ))}
          <span className="z-10">
            <Art id={4} />
          </span>
        </span>
        <span className={thin}>{t("sources")}</span>
      </StepLink>
      <div {...cue("slide", 1950)} className="absolute end-[4%] top-[24%] w-[43%]">
        <StepLink
          select={select}
          index={result}
          className={cn(sheet, "grid gap-[2.4cqw] p-[3.3cqw]")}
        >
          <strong className={cn(row, "text-[3cqw]")}>
            <Icon name="clock" className={accent} />
            {t("conflict")}
          </strong>
          {(["site", "listing"] as const).map((k, i) => (
            <span key={k} className={between}>
              {t(k)}
              <bdi className="font-bold">{i ? "09:00" : "08:00"}</bdi>
            </span>
          ))}
        </StepLink>
      </div>
      <div {...cue("pop", 4550)} className="absolute end-[7%] top-[68%]">
        <StepLink
          select={select}
          index={plan}
          className={cn(
            row,
            "rounded-full bg-primary px-[3.2cqw] py-[2cqw] text-primary-foreground hover:text-primary-foreground",
          )}
        >
          <Icon name="right" />
          {t("action")}
        </StepLink>
      </div>
    </>
  );
}

function Signature({ select }: Walkthrough) {
  const t = useTranslations("motion.signature-generator");
  const [brand, copy, details] = guideArt["signature-generator"].steps;
  return (
    <>
      <div className={cn(panel, "top-[11%] pb-[6cqw]")}>
        <strong className={cn(row, title, "border-b border-(--border-default) pb-[2.8cqw]")}>
          <Icon name="pages" className={accent} />
          {t("title")}
        </strong>
        <div aria-hidden="true" className="my-[4cqw] grid gap-[2cqw]">
          {[35, 90, 66].map((w) => (
            <div key={w} style={{ width: w + "%" }} className={rule} />
          ))}
        </div>
        <div className={cn(soft, "flex items-center gap-[3cqw] rounded-[2.4cqw] p-[3cqw]")}>
          <StepLink
            select={select}
            index={brand}
            className="grid justify-items-center gap-[1cqw] rounded-lg"
          >
            <img
              alt=""
              src="/media/0-160.webp"
              {...cue("pop", 350, 800)}
              className="size-[12cqw]"
            />
            <strong {...cue("rise", 980)} className="text-[2.5cqw]">
              {t("brand")}
            </strong>
          </StepLink>
          <StepLink
            select={select}
            index={details}
            className="grid gap-[.9cqw] rounded-lg border-s-2 border-(--color-brand-purple) ps-[3cqw]"
          >
            <strong {...cue("type", 1300, 850)} className={title}>
              {t("name")}
            </strong>
            <span {...cue("type", 2100, 730)}>{t("role")}</span>
            <bdi {...cue("type", 2750, 900)} className={cn(thin, accent)}>
              lina@palm.example
            </bdi>
            <span {...cue("rise", 3650)} className={row}>
              <img src="/media/tools/linkedin.svg" className="size-[3cqw]" alt="LinkedIn" />
              <bdi className={thin}>palm.example</bdi>
            </span>
          </StepLink>
        </div>
      </div>
      <div {...cue("pop", 4550)} className="absolute end-[12%] top-[68%]">
        <StepLink
          select={select}
          index={copy}
          className={cn(sheet, row, "rounded-full px-[3cqw] py-[2cqw] font-medium")}
        >
          <Icon name="check" className={accent} />
          {t("copy")}
        </StepLink>
      </div>
    </>
  );
}

export const scenes = {
  "growth-officer": Campaign,
  "candidate-screen": Candidates,
  "business-pulse": Pulse,
  "seo-war-room": Search,
  "customer-copilot": Support,
  "business-dashboard": Traffic,
  "offer-letter": Offer,
  "procurement-officer": Quotes,
  "cap-table-officer": Ownership,
  "brand-radar": Radar,
  "signature-generator": Signature,
};
