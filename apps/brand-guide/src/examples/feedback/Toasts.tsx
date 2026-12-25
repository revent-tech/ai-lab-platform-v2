import { Button } from "@repo/ui/components/button";
import { useToast } from "@repo/ui/components/toast";
import { useText } from "@/guide/locale.ts";

export default function Toasts() {
  const t = useText();
  const toast = useToast();
  return (
    <div className="flex flex-wrap gap-2.5">
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast(t("Changes saved.", "تم حفظ التغييرات."))}
      >
        {t("Success", "نجاح")}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast(t("Your draft has unsaved changes.", "لديك تغييرات غير محفوظة."), "warning")
        }
      >
        {t("Warning", "تنبيه")}
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() => toast(t("Upload failed. Try again.", "تعذر الرفع. حاول مرة أخرى."), "error")}
      >
        {t("Error", "خطأ")}
      </Button>
    </div>
  );
}
