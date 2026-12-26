import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { useState } from "react";
import { filmFiles, type HostedFilm } from "@/video/films.ts";

export function FilmPlayer({ film }: { film: HostedFilm }) {
  const [locale, setLocale] = useState("en");
  const [theme, setTheme] = useState("light");
  const { video, poster, captions } = filmFiles(film.id, locale, theme);
  return (
    <article>
      <video
        // A new source needs a new element, or its captions stay on the old language.
        key={video}
        controls
        playsInline
        preload="none"
        poster={poster}
        src={video}
        aria-label={film.title}
        className="aspect-video w-full rounded-[22px] bg-(--color-navy-950)"
      >
        <track
          kind="captions"
          src={captions}
          srcLang={locale}
          label={locale === "ar" ? "العربية" : "English"}
        />
      </video>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[46ch]">
          <h3 className="text-xl">{film.title}</h3>
          <p className="mt-1">{film.text}</p>
          <p className="text-sm text-muted-foreground">{film.spec}</p>
        </div>
        <div className="flex gap-2">
          <ToggleGroup
            aria-label={`Language of ${film.title}`}
            value={locale}
            onValueChange={(value) => value && setLocale(value)}
          >
            <ToggleGroupItem value="en">EN</ToggleGroupItem>
            <ToggleGroupItem value="ar">AR</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup
            aria-label={`Theme of ${film.title}`}
            value={theme}
            onValueChange={(value) => value && setTheme(value)}
          >
            <ToggleGroupItem value="light">Light</ToggleGroupItem>
            <ToggleGroupItem value="dark">Dark</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
    </article>
  );
}
