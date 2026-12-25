import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

const VISIBLE_PAGES = 4;

const pageButton =
  "grid size-9 cursor-pointer place-items-center rounded-[11px] border border-border bg-background text-[15px] tabular-nums outline-none transition-colors hover:bg-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-default disabled:opacity-45 disabled:hover:bg-background aria-[current=page]:border-transparent aria-[current=page]:bg-primary aria-[current=page]:font-semibold aria-[current=page]:text-primary-foreground [&_svg]:size-4 rtl:[&_svg]:-scale-x-100";

/** Moves through pages of records. Pages count from 1; at most four numbers show at a time. */
function Pagination({
  className,
  page,
  pageCount,
  onPageChange,
  label = "Pagination",
  previousLabel = "Previous page",
  nextLabel = "Next page",
  pageLabel = (n) => `Page ${n}`,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Screen-reader text, for localized pages. */
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
  pageLabel?: (page: number) => string;
}) {
  const first = Math.max(1, Math.min(page - 1, pageCount - VISIBLE_PAGES + 1));
  const pages = Array.from({ length: Math.min(VISIBLE_PAGES, pageCount) }, (_, i) => first + i);

  return (
    <nav
      data-slot="pagination"
      aria-label={label}
      className={cn("flex flex-wrap items-center gap-[5px]", className)}
      {...props}
    >
      <button
        type="button"
        className={pageButton}
        aria-label={previousLabel}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeftIcon />
      </button>
      {pages.map((n) => (
        <button
          key={n}
          type="button"
          className={pageButton}
          aria-label={pageLabel(n)}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onPageChange(n)}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        className={pageButton}
        aria-label={nextLabel}
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRightIcon />
      </button>
    </nav>
  );
}

export { Pagination };
