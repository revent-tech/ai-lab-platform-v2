import { Alert } from "@repo/ui/components/alert";
import { Button } from "@repo/ui/components/button";
import { formatOf } from "@/studio/formats.ts";
import type { Studio } from "@/studio/use-studio.ts";
import { useCanvas } from "@/studio/use-canvas.ts";

export function StudioPreview({ studio: { preset, design } }: { studio: Studio }) {
  const { ref, state, download } = useCanvas(design, preset.id);
  const { width, height } = formatOf(design.format);
  return (
    <div className="grid justify-items-center gap-5 rounded-[22px] bg-secondary p-7 max-[560px]:p-4">
      {state === "failed" && (
        <Alert tone="error">The artwork did not load. Reload the page to try again.</Alert>
      )}
      <canvas
        ref={ref}
        role="img"
        aria-label={`Preview: ${[design.headline, design.text, design.action].filter(Boolean).join(" ")}`}
        className="max-h-[58vh] max-w-full"
      />
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button size="sm" disabled={state !== "ready"} onClick={download}>
          Download PNG
        </Button>
        <span className="text-sm text-muted-foreground tabular-nums">
          {width} × {height}
        </span>
      </div>
    </div>
  );
}
