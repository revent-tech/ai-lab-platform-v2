# Revent brand kit (reference copy)

`v2.2/` holds the source files of the Revent AI Lab brand kit, edition 2.2. To read or use the brand, open the guide, `apps/brand-guide`, which shows these files and adds components, the studio and prompts:

```sh
bun run --cwd apps/brand-guide dev
```

| Folder or file | What it is | Used by the guide |
| --- | --- | --- |
| `Artwork/Web/`, `Agent artwork.png` | The 14 agents' forms | Yes |
| `Campaigns/Web/` | The 26 campaign graphics, as JPEGs made from the kit's PNGs | Yes |
| `Fonts/*.woff2` and `IBM-Plex-Sans-Arabic-SemiBold.ttf` | Fonts for the browser | Yes |
| The other `Fonts/*.ttf` | Desktop fonts to install for design and video, with their licenses | No |
| `Identity/*.svg` | Logo for light and dark surfaces, and the mark | Yes |
| `Identity/*.png` | Avatars, lockups and the mark for social profiles and documents | No |
| `Marketing/` | Copy bank, email template, post planner | Yes |
| `Reels/` | Storyboard, script, captions, stills, safe areas, lower thirds | Yes |
| `Source/agents.json`, `Source/brand-tokens.json` | Agent data and colors | Yes |
| `Source/build-forms.py` | Builds the 3D forms in Blender | Named in a prompt |

Left out, because the guide or a file above replaces them: `Brand guide.pdf`, `Start.html`, `Guide.html`, `Reel guide.html` and `.pdf`, `Campaign Studio.html`, `START HERE.txt`, `Agent map.csv`, `Source/agents.js`, `Source/palette.css`, `Reels/README.txt`, the web versions of Inter and Roboto, and the kit's HTML components (`UI/`, `Forms/`, `Components/`). Left out for size: the PNGs in `Campaigns/`, the 1600 px `Artwork/*.png` and `Source/Revent-Agent-Forms.blend`. All of them are in the original `Revent-Brand-Kit-v2.2.zip`.

Do not edit files under `v2.2/`. For a new edition, add `v3.x/` beside it, point the guide's `@kit` alias at it and update the comparison below.

## What the repo does differently (checked against v2.2)

Same as the kit: all colour primitives, the dark and light semantic tokens, the brand gradient, radii, the 14 agents (slugs and department assignments), the kit's variable Manrope and DM Sans (Latin) and IBM Plex Sans Arabic 400/500/600/700, all from the kit's font files.

| Area | Kit v2.2 | Repo | Action |
| --- | --- | --- | --- |
| Logos (`revent-lab-logo*.svg`) | Only the word "lab" was redrawn (wider, lighter); the mark and "revent" are unchanged | Updated to v2.2 | Done. Videos, posters and PDFs with the old "lab" can stay. |
| Favicon | `Identity/revent-mark.svg` | Updated; also used as the header mark below 560px | Done. |
| `brand-tokens.css` | Kit ships `Source/brand-tokens.json` | Vendored file comes from an older generator and adds fonts (Inter, Aeonik, Space Grotesk, Anton, Readex), `--gradient-brand`, semantic variables | Values match the JSON. The extra font stacks do not exist in the kit and are unused. Update values from the JSON when the kit changes. |
| Type | Manrope (headlines), DM Sans (body), Inter (captions), Roboto (corporate) | Manrope and DM Sans, as in the kit's own web components | Done. Roboto and Inter are not used on screen; Inter is for reel captions. |
| Component library | `Components/`, `UI/`, `Forms/` (removed here) | `@repo/ui`, shown live in `apps/brand-guide` | Done. The video and email pieces (lower third, caption, end card, email signature) have no `@repo/ui` version; take those from the original zip or git history. |
| Marketing copy | `Marketing/Copy bank.txt`, `Post planner.csv`, `Email template.html` | Landing copy lives in `src/locales/*.json` | Cross-check wording when editing copy. |
| Logo lockups, avatars | `Identity/` PNG and SVG lockups, avatars | Only the two SVG logos and the favicon | Available when needed. |
