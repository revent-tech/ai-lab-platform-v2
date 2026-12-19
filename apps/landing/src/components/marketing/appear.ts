import { useEffect, useRef, useState } from "react";

/** True once the element has scrolled into view, so one-off entrance animations start then. */
export function useAppear<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [appeared, setAppeared] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]!.isIntersecting) return;
        setAppeared(true);
        observer.disconnect();
      },
      { threshold: 0.18 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, appeared] as const;
}
