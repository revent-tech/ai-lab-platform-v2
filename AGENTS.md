<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->

# Project: AI Lab Platform v2

Turborepo monorepo on Bun workspaces (`apps/*`, `packages/*`). Node >= 24, Bun 1.4.5.

## Layout

- `apps/landing`: Astro + React + TypeScript marketing site (static pages with React islands). The product app will be a separate Vite app.
- `apps/brand-guide`: the brand guide, an internal Vite app and the one place for the whole brand: foundations, every `@repo/ui` component live, marketing, video, reels and prompts (`bun run --cwd apps/brand-guide dev`). It deploys as its own image (`apps/brand-guide/Dockerfile`), apart from the landing.
- `packages/ui`: shared shadcn-style components, brand tokens and theme (`@repo/ui`).
- `packages/typescript-config`: shared tsconfig presets (`base`, `react-library`, `vite-react`).

## Conventions

- **Astro is for the landing only; the product app will use Vite. Neither uses Next.js.** Build output goes to `dist/` (matches `turbo.json`). The landing's pages are static HTML; only interactive parts are React islands (`client:load`, `client:visible`, `client:idle`), and each island receives only the messages it reads. `astro check` does not support TypeScript 7, so `.astro` files are not type-checked; keep logic in `.ts` and `.tsx` files.
- **CSP comes from Astro.** `security.csp` in `astro.config.mjs` writes a hashed policy into each page, so the nginx header only sets `frame-ancestors`. Do not add `script-src` or `style-src` to the nginx header, and avoid inline scripts (the one blocking script is `public/theme-init.js`).
- **Lint and format are root-level only**, via oxlint (`.oxlintrc.json`) and oxfmt (`.oxfmtrc.json`) as turbo root tasks (`//#lint`, `//#format`). Do not add ESLint, Prettier, or per-package lint/format scripts.
- The landing extends `astro/tsconfigs/strict`; Vite apps extend `@repo/typescript-config/vite-react.json`. Each app defines `dev`, `build` and `check-types` scripts.
- **One component per file, one responsibility per file.** A component lives in its own PascalCase file named after it. State and side effects go in a `use-*.ts` hook, pure mapping (payloads, summaries, data tables) in plain `.ts` files, and a screen is a thin composition of those pieces. A feature with several parts gets a folder (`custom-agents/brief/`, `partners/apply/`); pieces shared by several features live in `components/<area>/` (for example `components/form/`) or `lib/`. Calls to the app's API live in `apps/landing/src/services/`: one function per endpoint, taking a typed request and returning a typed promise. If a file grows past a screenful of JSX, split it.
- Use `bun` (not npm/yarn/pnpm). Add dependencies with `bun add` in the target workspace.

## Tests

Vitest, in `apps/landing` and `apps/brand-guide`, covers plain logic only: validation, payloads, API handling and data mapping, not components or pages. Run them with `bun run test`; `bun test` is Bun's own runner, which `bunfig.toml` stops with a message. A test sits beside its file as `*.test.ts`; the landing's shared fixtures are in `src/test/`. The landing's config is a plain `vitest.config.ts`, not Astro's `getViteConfig()`, which needs a `.env` and fetches pricing. Coverage thresholds apply to the files listed in `coverage.include`; a new kind of logic file must be added there. `.github/workflows/checks.yml` runs lint, format, type checks and the suite with coverage on every pull request; the pre-commit hook does not run tests.

## Styling and brand

- **Tailwind v4 utility classes first.** Class names must be literal strings, since Tailwind cannot detect composed ones. CSS files hold only theme tokens, `@font-face` and base typography.
- **Reusable primitives go in `packages/ui`; page-specific code stays in `apps/landing`.** Components follow shadcn (new-york) conventions on the `radix-ui` package; write them by hand, not through the CLI.
- **`@repo/ui` is the only component library.** It replaces the kit's own HTML components, which were removed from `docs/brand-kit/v2.2/`; do not add them back. When you add or change a component, add or update its example in `apps/brand-guide/src/examples/<group>/` and list new files in `src/guide/examples.ts`. The guide shows each example's own source, so keep examples short and real. The other pages read their text and files from the kit; add a page or section in `src/pages/pages.ts`. A prompt is one Markdown file in `src/prompts/<group>/` (see the README there). In this theme `rounded-sm` to `rounded-xl` are 16 to 28px; write smaller corners as `rounded-[12px]`.
- **Status colors for text** are `text-success`, `text-warning`, `text-error` and `text-info`. The kit's `--status-*` variables are for fills and icons, and are too light for small text.
- **The brand kit's source files are in `docs/brand-kit/v2.2/`** (see `docs/brand-kit/README.md` for what differs from the repo). Check it before any brand decision.
- **Follow the Revent brand kit.** Colors come from the vendored `packages/ui/src/styles/brand-tokens.css`: use its variables, never raw hex values, and never sample colors by eye. Do not edit that file by hand. Kit v2.2 no longer ships it (only `Source/brand-tokens.json`, whose values it matches), so when the kit changes, update its values from `docs/brand-kit/<version>/Source/brand-tokens.json`. Its extra font stacks (Inter, Aeonik, Anton, Readex and others) are unused; do not use them. The kit keeps Inter for reel captions only.
- Type follows the kit's web components: Manrope for headlines (variable, weight 650 for display text) and DM Sans for body and UI, both shipped as the kit's variable fonts in `apps/landing/public/fonts`; IBM Plex Sans Arabic for Arabic (400/500/600/700). The tokens are `--font-headline` (Manrope) and `--font-brand` (DM Sans) in `packages/ui/src/styles/globals.css`, and the product app uses the same. Roboto is not used; the kit reserves it for corporate documents. Arabic keeps zero letter-spacing and at least 1.55 line-height. The logo lockup is never narrower than 132px (use the mark alone below that) and keeps clear space of 30% of its height.
- Embed `revent-lab-logo.svg` on light surfaces and `revent-lab-logo-dark.svg` on dark ones (both from the kit); never redraw, recolor, mirror or rotate it. If the palette lacks a color you need, ask instead of inventing one.
- `@repo/ui` keeps `react` as a peer dependency to avoid duplicate React copies.

## Before finishing a change

```sh
bunx turbo run lint format check-types test:coverage build
```

Use `bun run format:fix` to fix formatting.

## Git hooks

Lefthook (`lefthook.yml`) runs on pre-commit: oxlint and oxfmt on staged files, plus `turbo run check-types`. Hooks install automatically on `bun install` (root `prepare` script). Fix failures instead of bypassing with `--no-verify`.
