import { Section } from "@/guide/Section.tsx";
import { FilmPlayer } from "@/video/FilmPlayer.tsx";
import { hostedFilms, maxFilm } from "@/video/films.ts";

export function Films() {
  return (
    <Section
      id="films"
      title="Films"
      text="What already exists. Reuse or cut down one of these before starting a new film."
    >
      <div className="grid grid-cols-2 items-start gap-x-[18px] gap-y-12 max-[910px]:grid-cols-1">
        {hostedFilms.map((film) => (
          <FilmPlayer key={film.id} film={film} />
        ))}
        <article>
          <img src={maxFilm.cover} alt="2 months of Max, free." className="w-full rounded-[22px]" />
          <h3 className="mt-4 text-xl">{maxFilm.title}</h3>
          <p className="mt-1">{maxFilm.text}</p>
          <p className="text-sm text-muted-foreground">{maxFilm.spec}</p>
        </article>
      </div>
    </Section>
  );
}
