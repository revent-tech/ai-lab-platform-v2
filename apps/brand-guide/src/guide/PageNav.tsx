import { cn } from "@repo/ui/lib/utils";
import { useEffect, useRef } from "react";
import { type Page, start, topics } from "@/pages/pages.ts";

export function PageNav({ page }: { page: Page }) {
  const nav = useRef<HTMLElement>(null);

  // On a narrow screen the row scrolls sideways, so bring the current page into sight.
  useEffect(() => {
    const row = nav.current;
    const link = row?.querySelector<HTMLElement>("[aria-current]");
    if (row && link) row.scrollLeft = link.offsetLeft - (row.clientWidth - link.offsetWidth) / 2;
  }, [page]);

  return (
    <nav
      ref={nav}
      aria-label="Pages"
      className="mx-auto flex w-[min(1176px,91%)] gap-6 overflow-x-auto pb-2.5 whitespace-nowrap [scrollbar-width:none]"
    >
      {[start, ...topics].map(({ id, title }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === page.id ? "page" : undefined}
          className={cn(
            "rounded-[4px] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
            id === page.id && "font-semibold text-foreground",
          )}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}
