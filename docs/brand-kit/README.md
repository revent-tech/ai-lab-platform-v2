# Revent brand kit (reference copy)

`v2.2/` is the Revent AI Lab brand kit, edition 2.2, stored here as the source of truth for brand questions. Start with `v2.2/START HERE.txt` and `v2.2/Brand guide.pdf`.

Left out to keep the repo small (they are in the original `Revent-Brand-Kit-v2.2.zip`): the 1600 px `Artwork/*.png` (the WebP set in `Artwork/Web/` is kept), `Reels/Reel guide.pdf` (the same pages as `Reel guide.html`) and `Source/Revent-Agent-Forms.blend`. `Campaigns/Web/` holds the 26 campaign graphics as JPEGs made from the 29 MB of originals in `Campaigns/*.png`.

Also removed: `UI/`, `Forms/` and `Components/`, the kit's own HTML components, which `@repo/ui` replaces. The kit's `Start.html` relied on them, so its agent list and component previews no longer work. `Campaign Studio.html` is removed too: the guide's Studio page (`apps/brand-guide/src/studio`) replaces it, and `Start.html` links to it no longer work. The kit's text files still mention these folders.

The guide to work from is `apps/brand-guide`, which reads its logos, artwork, fonts, colors, agent data, campaigns, copy and reel files from this folder, and adds prompts.

Do not edit files under `v2.2/`. For a new edition, add `v3.x/` beside it and update the comparison below.

## What the repo does differently (checked against v2.2)

Same as the kit: all colour primitives, the dark and light semantic tokens, the brand gradient, radii, the 14 agents (slugs and department assignments), the kit's variable Manrope and DM Sans (Latin) and IBM Plex Sans Arabic 400/500/600/700, all from the kit's font files.

| Area | Kit v2.2 | Repo | Action |
| --- | --- | --- | --- |
| Logos (`revent-lab-logo*.svg`) | Only the word "lab" was redrawn (wider, lighter); the mark and "revent" are unchanged | Updated to v2.2 | Done. Videos, posters and PDFs with the old "lab" can stay. |
| Favicon | `Identity/revent-mark.svg` | Updated; also used as the header mark below 560px | Done. |
| `brand-tokens.css` | Kit ships only `Source/palette.css` (primitives + gradient) and `Source/brand-tokens.json` (semantic tokens) | Vendored file comes from an older generator and adds fonts (Inter, Aeonik, Space Grotesk, Anton, Readex), `--gradient-brand`, semantic variables | Values match the JSON. The extra font stacks do not exist in the kit and are unused. Update values from the JSON when the kit changes. |
| Type | Manrope (headlines), DM Sans (body), Inter (captions), Roboto (corporate) | Manrope and DM Sans, as in the kit's own web components | Done. Roboto and Inter are not used. |
| Component library | `Components/`, `UI/`, `Forms/` (removed here) | `@repo/ui`, shown live in `apps/brand-guide` | Done. The video and email pieces (lower third, caption, end card, email signature) have no `@repo/ui` version; take those from the original zip or git history. |
| Marketing copy | `Marketing/Copy bank.txt`, `Post planner.csv`, `Email template.html` | Landing copy lives in `src/locales/*.json` | Cross-check wording when editing copy. |
| Logo lockups, avatars | `Identity/` PNG and SVG lockups, avatars | Only the two SVG logos and the favicon | Available when needed. |
