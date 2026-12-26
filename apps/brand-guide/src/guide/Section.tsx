import type { ReactNode } from "react";

export function Section({
  id,
  title,
  text,
  children,
}: {
  id: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border py-16">
      <h2
        id={`${id}-title`}
        className="text-[clamp(30px,3.6vw,46px)] leading-[1.12] tracking-[-0.045em]"
      >
        {title}
      </h2>
      <p className="mt-3 mb-9 max-w-[62ch] text-lg text-muted-foreground">{text}</p>
      {children}
    </section>
  );
}
