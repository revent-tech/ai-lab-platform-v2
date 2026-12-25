import { Skeleton } from "@repo/ui/components/skeleton";
import { useText } from "@/guide/locale.ts";

export default function LoadingSkeleton() {
  const t = useText();
  return (
    <div role="status" aria-busy="true" aria-label={t("Loading", "جارٍ التحميل")}>
      <div className="grid gap-[9px]">
        <Skeleton className="h-[22px] w-[42%]" />
        <Skeleton className="w-[95%]" />
        <Skeleton className="w-[72%]" />
      </div>
    </div>
  );
}
