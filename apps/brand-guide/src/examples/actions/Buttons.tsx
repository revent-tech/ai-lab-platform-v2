import { Button } from "@repo/ui/components/button";
import { ArrowRightIcon } from "lucide-react";
import { useText } from "@/guide/locale.ts";

export default function Buttons() {
  const t = useText();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        {t("Explore agent", "استكشف الوكيل")}
        <ArrowRightIcon className="size-4 rtl:-scale-x-100" />
      </Button>
      <Button variant="outline">{t("Watch the tour", "شاهد الجولة")}</Button>
      <Button variant="secondary">{t("Save draft", "حفظ المسودة")}</Button>
      <Button variant="link">{t("Learn more", "اعرف المزيد")}</Button>
    </div>
  );
}
