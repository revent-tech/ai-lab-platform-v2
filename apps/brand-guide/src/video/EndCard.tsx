import logo from "@kit/Identity/revent-lab-logo-dark.svg";

/** The close of every film: the finished lockup and one address, at 30% of the frame's width. */
export function EndCard() {
  return (
    <div>
      <h3 className="mb-4 text-lg">End card</h3>
      <div
        data-theme="dark"
        className="@container grid aspect-video place-content-center justify-items-center gap-[3cqw] rounded-[22px] bg-(--color-navy-950) text-(--text-on-brand)"
      >
        <img src={logo} alt="Revent Lab" className="w-[30cqw]" />
        <span className="text-[2.6cqw]">ailab.revent.store</span>
      </div>
      <p className="mt-4 text-muted-foreground">
        Hold it for 1.5 to 2.5 seconds, with the logo at 25 to 35% of the frame's width and one
        address or action.
      </p>
    </div>
  );
}
