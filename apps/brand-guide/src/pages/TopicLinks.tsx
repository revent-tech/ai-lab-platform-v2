import { topics } from "@/pages/pages.ts";

/** The guide's contents: each page, what it holds and its sections. */
export function TopicLinks() {
  return (
    <ul>
      {topics.map((page) => (
        <li
          key={page.id}
          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-x-10 gap-y-3 border-t border-border py-8 max-[740px]:grid-cols-1"
        >
          <h2 className="text-[32px] leading-tight tracking-[-0.045em]">
            <a
              href={`#${page.id}`}
              className="rounded-[4px] outline-none hover:text-brand focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              {page.title}
            </a>
          </h2>
          <div>
            <p className="text-lg">{page.text}</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-muted-foreground">
              {page.sections.map(([id, title]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="rounded-[4px] underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
}
