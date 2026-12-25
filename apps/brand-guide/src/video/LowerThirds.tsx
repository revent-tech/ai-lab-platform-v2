import { Button } from "@repo/ui/components/button";
import { NativeSelect } from "@repo/ui/components/native-select";
import { useState } from "react";
import { lowerThirds } from "@/video/lower-thirds.ts";

const THEMES = ["light", "dark"] as const;

export function LowerThirds() {
  const [slug, setSlug] = useState(lowerThirds[0]!.slug);
  const label = lowerThirds.find((item) => item.slug === slug)!;
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg">Lower third</h3>
        <div className="w-[260px]">
          <NativeSelect
            aria-label="Agent on the lower third"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
          >
            {lowerThirds.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </NativeSelect>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-[18px] max-[740px]:grid-cols-1">
        {THEMES.map((theme) => (
          <div key={theme}>
            <div className="grid aspect-[16/7] place-items-center rounded-[22px] bg-[image:var(--gradient-brand)] p-6">
              <img
                src={label[theme]}
                alt={`${label.name}, ${theme} label`}
                className="w-[min(420px,100%)]"
              />
            </div>
            <Button asChild variant="outline" size="sm" className="mt-3">
              <a href={label[theme]} download={`${slug}-${theme}.png`}>
                Download the {theme} PNG
              </a>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
