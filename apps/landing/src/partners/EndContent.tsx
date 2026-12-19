import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { Badge } from "@repo/ui/components/badge";
import { cn } from "@repo/ui/lib/utils";
import { useTranslations } from "use-intl";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { Talk } from "@/components/marketing/Talk.tsx";

/** The partner FAQs and the contact card. */
export function EndContent() {
  const t = useTranslations("partnersEnd");
  const items = [0, 1, 2, 3, 4];
  return (
    <>
      <section
        id="faq"
        className={cn(
          wrap,
          block,
          anchor,
          "grid grid-cols-[1fr_1.12fr] items-start gap-[8%] max-[940px]:mx-auto max-[940px]:w-[min(88%,670px)] max-[940px]:grid-cols-1 max-[940px]:gap-9 max-[1120px]:gap-[5%] [&>*]:min-w-0",
        )}
      >
        <div>
          <Badge variant="eyebrow">{t("faq.caption")}</Badge>
          <h2 className="mb-0">{t("faq.title")}</h2>
        </div>
        <Accordion type="single" collapsible className="border-b border-border">
          {items.map((i) => (
            <AccordionItem key={i} value={String(i)}>
              <AccordionTrigger>{t(`faq.items.${i}.q`)}</AccordionTrigger>
              <AccordionContent>
                <p className="text-[17px]">{t(`faq.items.${i}.a`)}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <Talk ns="partnersEnd.talk" />
    </>
  );
}
