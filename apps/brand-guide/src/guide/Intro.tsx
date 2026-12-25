import { agent } from "@/guide/agents.ts";

export function Intro() {
  return (
    <div className="flex items-center justify-between gap-8 py-20 max-[740px]:py-12">
      <div>
        <h1 className="text-[clamp(42px,6.4vw,80px)] leading-[1.05] tracking-[-0.055em]">
          Brand guide
        </h1>
        <p className="mt-5 max-w-[54ch] text-xl text-muted-foreground max-[560px]:text-lg">
          Everything for making Revent AI Lab material in one place: the identity, live interface
          components, campaigns, films, reels and the prompts to make more.
        </p>
      </div>
      <img
        src={agent("growth-officer").image}
        alt=""
        className="w-[min(280px,28vw)] shrink-0 max-[740px]:hidden"
      />
    </div>
  );
}
