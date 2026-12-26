import { Button } from "@repo/ui/components/button";
import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/toggle-group";
import { MoonIcon, SunIcon } from "lucide-react";
import type { Locale } from "@/guide/locale.ts";
import { Logo } from "@/guide/Logo.tsx";
import { PageNav } from "@/guide/PageNav.tsx";
import { SectionNav } from "@/guide/SectionNav.tsx";
import type { Page } from "@/pages/pages.ts";

export function Header({
  page,
  locale,
  dark,
  onLocale,
  onTheme,
}: {
  page: Page;
  locale: Locale;
  dark: boolean;
  onLocale: (locale: Locale) => void;
  onTheme: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex w-[min(1176px,91%)] items-center justify-between gap-4 py-3.5">
        <a href="#start" className="shrink-0">
          <Logo className="block w-[148px] max-[560px]:w-[132px]" />
        </a>
        <div className="flex items-center gap-2">
          <ToggleGroup
            aria-label="Language of the examples"
            value={locale}
            onValueChange={(value) => value && onLocale(value as Locale)}
          >
            <ToggleGroupItem value="en">EN</ToggleGroupItem>
            <ToggleGroupItem value="ar" lang="ar" aria-label="العربية">
              ع
            </ToggleGroupItem>
          </ToggleGroup>
          <Button
            variant="secondary"
            size="icon"
            aria-label={dark ? "Use the light theme" : "Use the dark theme"}
            onClick={onTheme}
          >
            {dark ? <SunIcon className="size-[18px]" /> : <MoonIcon className="size-[18px]" />}
          </Button>
        </div>
      </div>
      <PageNav page={page} />
      {page.sections.length > 0 && <SectionNav page={page} />}
    </header>
  );
}
