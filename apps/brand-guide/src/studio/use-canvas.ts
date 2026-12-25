import { useEffect, useRef, useState } from "react";
import { loadStudio } from "@/studio/assets.ts";
import { draw } from "@/studio/draw.ts";
import { formatOf } from "@/studio/formats.ts";
import type { Design } from "@/studio/presets.ts";

/** Redraws the graphic on every change, and saves it as a PNG. */
export function useCanvas(design: Design, name: string) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let stale = false;
    loadStudio(design.artwork).then(
      (images) => {
        if (stale || !ref.current) return;
        draw(ref.current, design, images);
        setState("ready");
      },
      () => !stale && setState("failed"),
    );
    return () => {
      stale = true;
    };
  }, [design]);

  const download = () => {
    if (!ref.current) return;
    const { width, height } = formatOf(design.format);
    const link = document.createElement("a");
    // Not toBlob: browsers put it off until they are idle, which can take seconds.
    link.href = ref.current.toDataURL("image/png");
    link.download = `Revent-${name}-${width}x${height}.png`;
    link.click();
  };

  return { ref, state, download };
}
