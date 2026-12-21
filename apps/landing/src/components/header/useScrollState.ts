import { useEffect, useState } from "react";
import { SECTION_IDS } from "./constants.ts";

/** Pin the bar and find the section in view, to highlight its nav item. */
export function useScrollState() {
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      // Two thresholds, so the bar does not flip back and forth while the scroll rests near one.
      setPinned((was) => (was ? window.scrollY > 8 : window.scrollY > 24));
      const threshold = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) + 4;
      let id: string | null = null;
      for (const sectionId of SECTION_IDS) {
        const el = document.getElementById(sectionId);
        if (!el) continue;
        if (
          el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop) <=
          threshold
        )
          id = sectionId;
      }
      setActive(id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return { pinned, active };
}
