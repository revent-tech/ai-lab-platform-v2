import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { FOUNDER_CALL_URL } from "@/data";
import { block, wrap } from "@/lib/layout";
import { useAgentNames } from "@/pricing/use-agent-names.ts";
import { freeAgents, paidPlans, proAgents, usd, yearlyDeal } from "@/pricing.ts";

const faqKeys = ["perAgent", "free", "yearly", "cancel", "seats"] as const;

export function PricingFaq() {
  const t = useTranslations("pricing.faq");
  const { list } = useAgentNames();
  const [pro, max] = paidPlans;
  if (!pro || !max) return null;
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
