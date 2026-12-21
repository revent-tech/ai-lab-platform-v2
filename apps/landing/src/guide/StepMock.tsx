import { cn } from "@repo/ui/lib/utils";
import { useLocale } from "use-intl";
import type { Mock } from "@/guide/guide-types.ts";
import { link } from "@/guide/guide-styles.ts";

const surface = "bg-(--surface-elevated) dark:bg-(--surface-card)";

/** A walkthrough step's sample screen. */
export function StepMock({ mock }: { mock: Mock }) {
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
