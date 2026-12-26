/** Short rules in columns, under a foundation's specimen. */
export function Rules({ rules }: { rules: readonly (readonly [string, string])[] }) {
  return (
    <dl className="mt-9 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-x-9 gap-y-6">
      {rules.map(([term, text]) => (
        <div key={term}>
          <dt className="font-semibold">{term}</dt>
          <dd className="mt-1 text-muted-foreground">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
