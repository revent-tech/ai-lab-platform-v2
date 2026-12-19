import { useEffect, useRef } from "react";

/** Steps through the 6 x 6 pose sheets while the hero is on screen and motion is allowed. */
export function usePoses(
  hero: React.RefObject<HTMLElement | null>,
  models: React.RefObject<HTMLElement | null>[],
  paused: boolean,
  sheets: string[],
) {
  const pausedRef = useRef(paused);
  const schedule = useRef<() => void>(() => {});
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const els = models.map((m) => m.current);
    let visible = false;
    let raf = 0;
    let prior = 0;
    let elapsed = 0;
    const ready = new Set<number>();

    const tick = (time: number) => {
      raf = 0;
      if (pausedRef.current || !visible || reduced.matches || document.hidden) return;
      if (time - prior > 33) {
        elapsed += Math.min(70, time - prior);
        prior = time;
        els.forEach((el, i) => {
          if (!el || !ready.has(i)) return;
          const n = Math.round(17.5 + 17.5 * Math.sin(elapsed / (i ? 1670 : 1510) + i * 2.6));
          el.style.backgroundPosition = `${(n % 6) * 20}% ${Math.floor(n / 6) * 20}%`;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    schedule.current = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const load = () => {
      if (reduced.matches) return;
      els.forEach((el, i) => {
        if (!el || ready.has(i)) return;
        const image = new Image();
        image.onload = () => {
          el.style.backgroundImage = `url("${image.src}")`;
          el.style.backgroundSize = "600% 600%";
          el.style.backgroundPosition = "40% 60%";
          ready.add(i);
          schedule.current();
        };
        image.src = sheets[i]!;
      });
    };
    const onChange = () => {
      load();
      schedule.current();
    };
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0]!.isIntersecting;
      schedule.current();
    });
    if (hero.current) observer.observe(hero.current);
    document.addEventListener("visibilitychange", onChange);
    reduced.addEventListener("change", onChange);
    load();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onChange);
      reduced.removeEventListener("change", onChange);
    };
  }, [hero, models, sheets]);

  useEffect(() => schedule.current(), [paused]);
}
