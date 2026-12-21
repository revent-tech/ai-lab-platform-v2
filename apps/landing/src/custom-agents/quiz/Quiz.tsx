import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { PIcon } from "@/components/marketing/icons.tsx";
import { CONTACT_CALL_URL } from "@/contact.ts";
import { anchor, block, split, wrap } from "@/lib/layout.ts";
import { Check } from "./Check.tsx";

export function Quiz() {
  const t = useTranslations("customAgents.agent");
  return (
    <div id="agent" className={cn(anchor, "border-y border-border bg-card")}>
      <div className={cn(wrap, block, split)}>
        <div>
          <Badge variant="eyebrow">{t("caption")}</Badge>
          <h2 className="mb-5 max-w-[18ch] text-[clamp(40px,4.05vw,56px)] max-[940px]:max-w-none max-[740px]:text-[35px]">
            {t("title")}
          </h2>
          <p>{t("text")}</p>
          <a
            className="mt-[26px] flex w-fit items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4"
            href={CONTACT_CALL_URL}
            target="_blank"
            rel="noopener"
          >
            <PIcon name="calendar" />
            {t("book")}
            <PIcon name="up" />
          </a>
        </div>
        <Check />
      </div>
    </div>
  );
}
