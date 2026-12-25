import { exampleGroups } from "@/guide/examples.ts";

const LINKS = [
  ["identity", "Logo"],
  ["colors", "Color"],
  ["typography", "Type"],
  ["shape", "Shape"],
  ["agents", "Agents"],
  ...exampleGroups.map((group) => [group.id, group.title] as const),
  ["voice", "Voice"],
] as const;

export function SectionNav() {
  return (
    <nav
      aria-label="Sections"
      className="mx-auto flex w-[min(1176px,91%)] gap-5 overflow-x-auto pb-3 text-sm whitespace-nowrap [scrollbar-width:none]"
    >
      {LINKS.map(([id, title]) => (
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
