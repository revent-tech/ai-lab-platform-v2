import { Export } from "@/video/Export.tsx";
import { Films } from "@/video/Films.tsx";
import { Motion } from "@/video/Motion.tsx";
import { Overlays } from "@/video/Overlays.tsx";

export function VideoPage() {
  return (
    <>
      <Films />
      <Overlays />
      <Motion />
      <Export />
    </>
  );
}
