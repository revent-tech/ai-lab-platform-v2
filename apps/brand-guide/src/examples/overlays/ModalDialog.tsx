import { Button } from "@repo/ui/components/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@repo/ui/components/dialog";
import { useToast } from "@repo/ui/components/toast";
import { useText } from "@/guide/locale.ts";

export default function ModalDialog() {
  const t = useText();
  const toast = useToast();
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm">{t("Review draft", "راجع المسودة")}</Button>
      </DialogTrigger>
      <DialogContent closeLabel={t("Close", "إغلاق")}>
        <DialogHeader>
          <DialogTitle className="pe-10">
            {t("Approve this draft?", "هل توافق على هذه المسودة؟")}
          </DialogTitle>
          <DialogDescription>
            {t("This is a sample. Nothing will be published.", "هذا مثال فقط. لن يُنشر أي محتوى.")}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button size="sm" variant="outline">
              {t("Cancel", "إلغاء")}
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button size="sm" onClick={() => toast(t("Draft approved.", "تم اعتماد المسودة."))}>
              {t("Approve", "موافقة")}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
