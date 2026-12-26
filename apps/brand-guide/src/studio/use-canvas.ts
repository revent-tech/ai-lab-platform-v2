import { useEffect, useRef, useState } from "react";
import { loadStudio } from "@/studio/assets.ts";
import { draw } from "@/studio/draw.ts";
import { formatOf } from "@/studio/formats.ts";
import type { Design } from "@/studio/presets.ts";

/** Redraws the graphic on every change, and saves it as a PNG. */
export function useCanvas(design: Design, name: string) {
  const ref = useRef<HTMLCanvasElement>(null);
  // Remembers which design it is about, so a design that is still loading never counts as ready
  // and a download cannot save the graphic before it.
  const [last, setLast] = useState<{ design: Design; state: "ready" | "failed" }>();
  const state = last?.design === design ? last.state : "loading";

  useEffect(() => {
    let stale = false;
    loadStudio(design.artwork).then(
      (images) => {
        if (stale || !ref.current) return;
        draw(ref.current, design, images);
        setLast({ design, state: "ready" });
      },
      () => !stale && setLast({ design, state: "failed" }),
    );
    return () => {
      stale = true;
    };
  }, [design]);

  const download = () => {
    if (!ref.current || state !== "ready") return;
    const { width, height } = formatOf(design.format);
    const link = document.createElement("a");
    // Not toBlob: browsers put it off until they are idle, which can take seconds.
    link.href = ref.current.toDataURL("image/png");
    link.download = `Revent-${name}-${width}x${height}.png`;
    link.click();
  };

  return { ref, state, download };
}
