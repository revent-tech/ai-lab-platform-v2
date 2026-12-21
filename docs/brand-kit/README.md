# Revent brand kit (reference copy)

`v2.2/` is the Revent AI Lab brand kit, edition 2.2, stored here as the source of truth for brand questions. Start with `v2.2/START HERE.txt` and `v2.2/Brand guide.pdf`.

Left out to keep the repo small (they are in the original `Revent-Brand-Kit-v2.2.zip`): `Campaigns/`, `Reels/`, the 1600 px `Artwork/*.png` (the WebP set in `Artwork/Web/` is kept), `Components/*.png` previews and `Source/Revent-Agent-Forms.blend`.

Do not edit files under `v2.2/`. For a new edition, add `v3.x/` beside it and update the comparison below.

## What the repo does differently (checked against v2.2)

Same as the kit: all colour primitives, the dark and light semantic tokens, the brand gradient, radii, the 14 agents (slugs and department assignments), Roboto 400/500/700 and IBM Plex Sans Arabic 400/500/700 web fonts (byte-identical).

| Area | Kit v2.2 | Repo | Action |
| --- | --- | --- | --- |
| Logos (`revent-lab-logo*.svg`) | viewBox 1152.17 wide, ~1 KB smaller | viewBox 1119.89 wide | The wordmark was revised. Re-copy from `Identity/`. |
| Favicon | `Identity/revent-mark.svg` | `public/favicon.svg` differs | Re-copy the mark. |
| `brand-tokens.css` | Kit ships only `Source/palette.css` (primitives + gradient) and `Source/brand-tokens.json` (semantic tokens) | Vendored file comes from an older generator and adds fonts (Inter, Aeonik, Space Grotesk, Anton, Readex), `--gradient-brand`, semantic variables | Values match the JSON. The font stacks do not exist in the kit. Decide whether to regenerate from the JSON. |
| Campaign type | Manrope (headlines), DM Sans (body), Inter (captions), Roboto (corporate) | Roboto everywhere | Kit scopes Manrope and DM Sans to campaign graphics. The landing's Roboto-only choice is consistent with "corporate materials". |
| Component library | `Components/brand.css`, `UI/` (16 interactive examples), `Forms/` | Own shadcn-style components in `packages/ui` | Use as design reference for the product app. Not imported. |
| Marketing copy | `Marketing/Copy bank.txt`, `Post planner.csv`, `Email template.html` | Landing copy lives in `src/locales/*.json` | Cross-check wording when editing copy. |
| Logo lockups, avatars | `Identity/` PNG and SVG lockups, avatars | Only the two SVG logos and the favicon | Available when needed. |
