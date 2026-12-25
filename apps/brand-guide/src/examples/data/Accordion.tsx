import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@repo/ui/components/accordion";
import { useText } from "@/guide/locale.ts";

export default function AccordionExample() {
  const t = useText();
  return (
    <Accordion type="single" collapsible defaultValue="approve">
      <AccordionItem value="approve" className="border-t-0">
        <AccordionTrigger size="sm">
          {t("Who approves the work?", "من يعتمد العمل؟")}
        </AccordionTrigger>
        <AccordionContent className="pb-4 text-muted-foreground">
          {t("Your team reviews drafts before publishing.", "يراجع فريقك المسودات قبل النشر.")}
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="connect">
        <AccordionTrigger size="sm">
          {t("What can I connect?", "ما الأدوات التي يمكنني ربطها؟")}
        </AccordionTrigger>
        <AccordionContent className="pb-4 text-muted-foreground">
          {t(
            "Available sources depend on the agent you choose.",
            "تعتمد المصادر المتاحة على الوكيل الذي تختاره.",
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
