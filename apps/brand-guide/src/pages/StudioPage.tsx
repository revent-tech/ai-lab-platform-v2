import { StudioControls } from "@/studio/StudioControls.tsx";
import { StudioPreview } from "@/studio/StudioPreview.tsx";
import { useStudio } from "@/studio/use-studio.ts";

export function StudioPage() {
  const studio = useStudio();
  return (
    <div className="grid grid-cols-[320px_minmax(0,1fr)] items-start gap-9 max-[910px]:grid-cols-1">
      <StudioControls studio={studio} />
      <div className="sticky top-[150px] max-[910px]:static max-[910px]:order-first">
        <StudioPreview studio={studio} />
      </div>
    </div>
  );
}
