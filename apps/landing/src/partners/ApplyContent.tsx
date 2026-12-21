import { cn } from "@repo/ui/lib/utils";
import { anchor, block, wrap } from "@/lib/layout.ts";
import { ApplyForm } from "./apply/ApplyForm.tsx";
import { ApplyIntro } from "./apply/ApplyIntro.tsx";

/** The application: three short steps, the last of which sends it. */
export function ApplyContent() {
  return (
    <div id="apply" className={cn(anchor, "border-y border-border bg-card")}>
      <div
        className={cn(
          wrap,
          block,
          "grid grid-cols-[1fr_1.12fr] items-start gap-[8%] max-[940px]:mx-auto max-[940px]:w-[min(88%,670px)] max-[940px]:grid-cols-1 max-[940px]:gap-9 max-[1120px]:gap-[5%] [&>*]:min-w-0",
        )}
      >
        <ApplyIntro />
        <ApplyForm />
      </div>
    </div>
  );
}
