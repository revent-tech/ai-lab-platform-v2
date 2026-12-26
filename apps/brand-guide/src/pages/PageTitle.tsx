export function PageTitle({ title, text }: { title: string; text: string }) {
  return (
    <div className="py-14 max-[740px]:py-10">
      <h1 className="text-[clamp(38px,5vw,64px)] leading-[1.06] tracking-[-0.055em]">{title}</h1>
      <p className="mt-4 max-w-[58ch] text-xl text-muted-foreground max-[560px]:text-lg">{text}</p>
    </div>
  );
}
