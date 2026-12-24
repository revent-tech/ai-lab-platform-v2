import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useLocale, useTranslations } from "use-intl";
import { Icon } from "@/components/Icon";
import type { IconName } from "@/data";
import { localePath } from "@/i18n";
import { anchor, block, textLink, wrap } from "@/lib/layout";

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
  const locale = useLocale();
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
      <a className={cn(textLink, "justify-center")} href={localePath(locale, "/explore")}>
        {t("link")} <Icon name="right" />
      </a>
    </section>
  );
}
