import type { Page } from "@/pages/pages.ts";

/** The sections of the page being read. */
export function SectionNav({ page }: { page: Page }) {
  return (
    <nav
      aria-label={`Sections of ${page.title}`}
      className="mx-auto flex w-[min(1176px,91%)] gap-5 overflow-x-auto pb-3 text-sm whitespace-nowrap [scrollbar-width:none]"
    >
      {page.sections.map(([id, title]) => (
        <a
          key={id}
          href={`#${id}`}
          className="rounded-[4px] text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          {title}
        </a>
      ))}
    </nav>
  );
}
