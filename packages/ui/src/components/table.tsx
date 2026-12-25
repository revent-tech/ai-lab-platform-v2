import { ArrowDownIcon, ArrowUpDownIcon, ArrowUpIcon } from "lucide-react";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

/**
 * `framed` is the data table of an app screen: a rounded frame, a tinted header and hover rows.
 * When it can scroll sideways, pass `label` so the scrolling region can be reached and named.
 */
function Table({
  className,
  variant = "plain",
  label,
  ...props
}: React.ComponentProps<"table"> & { variant?: "plain" | "framed"; label?: string }) {
  return (
    <div
      data-slot="table-container"
      className={cn(
        "overflow-x-auto outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        variant === "framed" && "rounded-[14px] border border-border",
      )}
      {...(label && { role: "region", "aria-label": label, tabIndex: 0 })}
    >
      <table
        data-slot="table"
        className={cn(
          "w-full border-collapse text-start text-sm",
          variant === "framed" &&
            "text-[15px] tabular-nums [&_tbody_tr:hover]:bg-card [&_td]:px-[18px] [&_td]:align-middle [&_th]:bg-card [&_th]:px-[18px] [&_th]:text-[13px] [&_th]:font-semibold [&_th]:text-muted-foreground [&_tr:last-child_td]:border-0",
          className,
        )}
        {...props}
      />
    </div>
  );
}

function TableHeader(props: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" {...props} />;
}

function TableBody(props: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" {...props} />;
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return <tr data-slot="table-row" className={cn("align-top", className)} {...props} />;
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn("border-b border-border py-3 pe-4 text-start font-medium", className)}
      {...props}
    />
  );
}

const SORT_ICONS = {
  none: ArrowUpDownIcon,
  ascending: ArrowUpIcon,
  descending: ArrowDownIcon,
} as const;

/** A column heading that sorts the table when pressed. */
function TableSortHead({
  sort = "none",
  onSort,
  children,
  ...props
}: Omit<React.ComponentProps<"th">, "aria-sort"> & {
  sort?: keyof typeof SORT_ICONS;
  onSort: () => void;
}) {
  const Icon = SORT_ICONS[sort];
  return (
    <TableHead scope="col" aria-sort={sort} {...props}>
      <button
        type="button"
        onClick={onSort}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] font-semibold outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        {children}
        <Icon aria-hidden="true" className="size-3.5" />
      </button>
    </TableHead>
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return (
    <td
      data-slot="table-cell"
      className={cn("border-b border-border py-3 pe-4", className)}
      {...props}
    />
  );
}

export { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableSortHead };
