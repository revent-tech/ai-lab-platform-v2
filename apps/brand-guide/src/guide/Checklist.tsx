import { Checkbox } from "@repo/ui/components/checkbox";

/** Boxes to tick while checking a piece of work. Nothing is saved. */
export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3.5">
      {items.map((item) => (
        <li key={item}>
          <label className="flex max-w-[70ch] cursor-pointer items-start gap-3 text-lg">
            <Checkbox className="mt-1" />
            {item}
          </label>
        </li>
      ))}
    </ul>
  );
}
