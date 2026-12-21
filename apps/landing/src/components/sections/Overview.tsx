import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import { caption, br } from "@/components/sections/shared.tsx";
import { agentArt } from "@/data";
import { anchor, block, wrap } from "@/lib/layout";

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
                  <strong className="text-[17px] font-medium tracking-[-0.02em] max-[520px]:text-[15px]">
                    {t("mock.drafts")}
                  </strong>
                  <small className={caption}>{tAgents("growth-officer.name")}</small>
                </div>
                <div className="flex-1 rounded-xl bg-muted p-3">
                  <small className={caption}>{t("mock.installed")}</small>
                  <strong className="text-[17px] font-medium tracking-[-0.02em] max-[520px]:text-[15px]">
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
                    src={agentArt(a.slug, 160)}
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
            className="flex-1 text-center font-heading text-[clamp(42px,5vw,70px)] leading-[1.15] font-[650] tracking-[-0.035em] not-first:border-s not-first:border-border max-[520px]:nth-3:border-0"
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
