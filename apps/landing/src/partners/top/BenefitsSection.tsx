import { Badge } from "@repo/ui/components/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@repo/ui/components/collapsible";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { PIcon, type PartnerIconName } from "@/components/marketing/icons.tsx";
import { anchor, block, split, wrap } from "@/lib/layout.ts";
import { Tiers } from "../scenes/Tiers.tsx";

const benefitIcons: PartnerIconName[] = ["layers", "calendar", "link"];

/** The partner benefits and the tiers illustration. */
export function BenefitsSection() {
  const t = useTranslations("partners");
  const items = [0, 1, 2];
  return (
    <div id="benefits" className={cn(anchor, "border-y border-border bg-card")}>
      <div className={cn(wrap, block, split)}>
        <div>
          <Badge variant="eyebrow">{t("benefits.caption")}</Badge>
          <h2 className="mb-5">{t("benefits.title")}</h2>
          <p>{t("benefits.lead")}</p>
          <ul className="mt-[30px] flex flex-col gap-[22px]">
            {items.map((i) => (
              <li key={i} className="flex items-start gap-[17px]">
                <PIcon name={benefitIcons[i]!} className="mt-[3px] size-[18px] text-brand" />
                <div>
                  <h3 className="text-[21px] leading-[1.3]">{t(`benefits.items.${i}.title`)}</h3>
                  <p className="mt-1.5 text-base">{t(`benefits.items.${i}.text`)}</p>
                </div>
              </li>
            ))}
          </ul>
          <Collapsible className="mt-2">
            <CollapsibleTrigger>{t("benefits.agreement")}</CollapsibleTrigger>
            <CollapsibleContent>
              <p className="mt-3 text-[15px]">{t("benefits.agreementNote")}</p>
              <p className="mt-3 text-[15px]">{t("benefits.legal")}</p>
            </CollapsibleContent>
          </Collapsible>
        </div>
        <Tiers />
      </div>
    </div>
  );
}
