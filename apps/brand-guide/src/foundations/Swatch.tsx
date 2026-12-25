import { useCopy } from "@/guide/use-copy.ts";

export function Swatch({ name, hex }: { name: string; hex: string }) {
  const { copied, copy } = useCopy();
  const variable = `--color-${name}`;
  return (
    <button
      type="button"
      onClick={() => copy(`var(${variable})`)}
      className="cursor-pointer rounded-2xl text-start outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
    >
      <span
        className="block h-[74px] rounded-2xl border border-border"
        style={{ background: `var(${variable})` }}
      />
      <span className="mt-2 block text-sm font-semibold">{name}</span>
      <span aria-live="polite" className="block text-[13px] text-muted-foreground">
        {copied ? "Copied" : hex}
      </span>
    </button>
  );
}
