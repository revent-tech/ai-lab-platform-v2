import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "@repo/ui/lib/utils";

function Breadcrumb({
  label = "Breadcrumb",
  className,
  children,
  ...props
}: React.ComponentProps<"nav"> & { label?: string }) {
  return (
    <nav data-slot="breadcrumb" aria-label={label} {...props}>
      <ol className={cn("flex flex-wrap items-center gap-2 text-[15px]", className)}>{children}</ol>
    </nav>
  );
}

/** One step of the path. Every step but the first draws its own separator. */
function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn(
        "flex items-center gap-2 not-first:before:text-muted-foreground not-first:before:content-['/'_/_'']",
        className,
      )}
      {...props}
    />
  );
}

function BreadcrumbLink({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "rounded-[4px] text-info underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    />
  );
}

/** The page being shown; the last step. */
function BreadcrumbPage(props: React.ComponentProps<"span">) {
  return <span data-slot="breadcrumb-page" aria-current="page" {...props} />;
}

export { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage };
