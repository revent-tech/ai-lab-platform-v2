import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import { cn } from "@repo/ui/lib/utils";
import { useState } from "react";
import { useLocale, useTranslations } from "use-intl";
import { localePath } from "../i18n";
import { guideHref } from "../lib/guides";
import { agents, departments } from "../data";
import { anchor, block, buttonRow, wrap } from "../lib/layout";
import { proAgents } from "../pricing";
import { Icon } from "./Icon";

export function Catalog() {
  const t = useTranslations("catalog");
  const tAgents = useTranslations("agents");
  const tDepartments = useTranslations("departments");
  const locale = useLocale();
  const [group, setGroup] = useState<(typeof departments)[number]>("all");

  return (
    <section className={cn("bg-muted", anchor)} id="agents">
      <div className={cn(wrap, block)}>
        <Badge variant="eyebrow">{t("eyebrow")}</Badge>
        <h2>{t("title")}</h2>
        <p>{t("body")}</p>
        <div className="mt-6 mb-[34px] flex flex-wrap items-center justify-start gap-2">
          {departments.map((d) => (
            <button
              key={d}
              className="rounded-[30px] border border-input px-[17px] py-2 text-[15px] hover:bg-primary hover:text-primary-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground max-[560px]:px-3 max-[560px]:py-[7px] max-[560px]:text-sm"
              aria-pressed={d === group}
              onClick={() => setGroup(d)}
            >
              {tDepartments(d)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3.5 max-[950px]:grid-cols-2 max-[560px]:grid-cols-1">
          {agents.map((a) =>
            group === "all" || group === a.department ? (
              <a
                key={a.slug}
                href={guideHref(locale, a.slug)}
                draggable="false"
                className="reveal relative block text-inherit hover:text-inherit rounded-[20px] bg-popover p-[22px] dark:border dark:border-border dark:hover:border-brand text-start transition-transform duration-200 hover:[transform:translateY(-4px)]"
              >
                <img
                  className="w-[70px]"
                  draggable="false"
                  alt=""
                  width="160"
                  height="160"
                  src={`/media/${a.art}-160.webp`}
                />
                <Icon name="up" className="absolute end-[22px] top-6" />
                <h3>{tAgents(`${a.slug}.name`)}</h3>
                <p className="mt-[5px] text-base">{tAgents(`${a.slug}.summary`)}</p>
                <span className="mt-3 inline-block rounded-full border border-border px-2.5 py-0.5 text-xs">
                  {t(proAgents.includes(a.slug) ? "plan.pro" : "plan.free")}
                </span>
              </a>
            ) : null,
          )}
        </div>
        <div className={buttonRow}>
          <Button asChild variant="outline">
            <a href={localePath(locale, "/pricing")}>{t("compare")}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
