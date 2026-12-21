import { cn } from "@repo/ui/lib/utils";
import { anchor, block, split, wrap } from "@/lib/layout.ts";
import { BriefForm } from "./build/BriefForm.tsx";
import { BuildIntro } from "./build/BuildIntro.tsx";

/** What happens next, and a short brief to send to the team, with the check's answers added. */
export function Build() {
  return (
    <div id="build" className={cn(anchor, "border-y border-border bg-card")}>
      <div className={cn(wrap, block, split, "items-start")}>
        <BuildIntro />
        <BriefForm />
      </div>
    </div>
  );
}
