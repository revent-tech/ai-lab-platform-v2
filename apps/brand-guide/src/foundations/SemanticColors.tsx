/** Tailwind colors the components use. Their values change with the theme. */
const ROLES = [
  ["bg-background", "background", "Page"],
  ["bg-card", "card", "Quiet panel"],
  ["bg-secondary", "secondary", "Chips, tracks, hover"],
  ["bg-primary", "primary", "Main action"],
  ["bg-foreground", "foreground", "Text"],
  ["bg-muted-foreground", "muted-foreground", "Supporting text"],
  ["bg-brand", "brand", "Links and markers"],
  ["bg-info", "info", "Neutral status"],
  ["bg-success", "success", "Done, active"],
  ["bg-warning", "warning", "Needs attention"],
  ["bg-error", "error", "Failed, invalid"],
] as const;

export function SemanticColors() {
  return (
    <>
      <h3 className="mt-12 mb-1.5 text-2xl tracking-[-0.035em]">Colors by role</h3>
      <p className="mb-6 text-muted-foreground">
        What to reach for in a component, as in <code className="font-mono text-sm">bg-card</code>{" "}
        or <code className="font-mono text-sm">text-error</code>. Switch the theme to see both sets.
      </p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-x-9">
        {ROLES.map(([className, name, use]) => (
          <li key={name} className="flex items-center gap-3.5 border-b border-border py-3">
            <span className={`size-9 shrink-0 rounded-[12px] border border-border ${className}`} />
            <span className="leading-snug">
              <b className="block text-sm font-semibold">{name}</b>
              <span className="text-[13px] text-muted-foreground">{use}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
