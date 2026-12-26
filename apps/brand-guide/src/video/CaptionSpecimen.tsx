import scene from "@kit/Reels/scene-5.jpg";

export function CaptionSpecimen() {
  return (
    <div>
      <h3 className="mb-4 text-lg">Caption</h3>
      <div className="relative aspect-video overflow-hidden rounded-[22px]">
        <img src={scene} alt="" className="size-full object-cover object-[50%_35%]" />
        <p className="absolute inset-x-0 bottom-[10%] mx-auto w-fit rounded-[12px] bg-(--color-navy-950)/75 px-4 py-2 text-center text-[clamp(18px,2.2vw,26px)] leading-tight font-semibold text-(--text-on-brand)">
          Start with one note.
        </p>
      </div>
      <p className="mt-4 text-muted-foreground">
        Light text on a 70 to 80% navy scrim, two lines at most. The captions section under Reels
        has the sizes.
      </p>
    </div>
  );
}
