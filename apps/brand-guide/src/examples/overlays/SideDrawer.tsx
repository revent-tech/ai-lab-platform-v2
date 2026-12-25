import { Button } from "@repo/ui/components/button";
import { DialogDescription, DialogTitle } from "@repo/ui/components/dialog";
import { Drawer, DrawerContent, DrawerTrigger } from "@repo/ui/components/drawer";
import { agent } from "@/guide/agents.ts";
import { useText } from "@/guide/locale.ts";

const officer = agent("ceo-brain");

export default function SideDrawer() {
  const t = useText();
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button size="sm" variant="outline">
          {t("View agent details", "عرض تفاصيل الوكيل")}
        </Button>
      </DrawerTrigger>
      <DrawerContent closeLabel={t("Close", "إغلاق")}>
        <img src={officer.image} alt="" className="mx-auto my-10 w-[120px]" />
        <DialogTitle>{t(officer.name, officer.arabic)}</DialogTitle>
        <DialogDescription className="mt-3">
          {t(officer.summary, officer.arSummary)}
        </DialogDescription>
      </DrawerContent>
    </Drawer>
  );
}
