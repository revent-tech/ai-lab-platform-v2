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
- `packages/ui`: shared shadcn-style components, brand tokens and theme (`@repo/ui`).
- `packages/typescript-config`: shared tsconfig presets (`base`, `react-library`, `vite-react`).

## Conventions

- **Astro is for the landing only; the product app will use Vite. Neither uses Next.js.** Build output goes to `dist/` (matches `turbo.json`). The landing's pages are static HTML; only interactive parts are React islands (`client:load`, `client:visible`, `client:idle`), and each island receives only the messages it reads. `astro check` does not support TypeScript 7, so `.astro` files are not type-checked; keep logic in `.ts` and `.tsx` files.
- **CSP comes from Astro.** `security.csp` in `astro.config.mjs` writes a hashed policy into each page, so the nginx header only sets `frame-ancestors`. Do not add `script-src` or `style-src` to the nginx header, and avoid inline scripts (the one blocking script is `public/theme-init.js`).
- **Lint and format are root-level only**, via oxlint (`.oxlintrc.json`) and oxfmt (`.oxfmtrc.json`) as turbo root tasks (`//#lint`, `//#format`). Do not add ESLint, Prettier, or per-package lint/format scripts.
- The landing extends `astro/tsconfigs/strict`; Vite apps extend `@repo/typescript-config/vite-react.json`. Each app defines `dev`, `build` and `check-types` scripts.
- Use `bun` (not npm/yarn/pnpm). Add dependencies with `bun add` in the target workspace.

## Styling and brand

- **Tailwind v4 utility classes first.** Class names must be literal strings, since Tailwind cannot detect composed ones. CSS files hold only theme tokens, `@font-face` and base typography.
- **Reusable primitives go in `packages/ui`; page-specific code stays in `apps/landing`.** Components follow shadcn (new-york) conventions on the `radix-ui` package; write them by hand, not through the CLI.
- **The full brand kit is stored in `docs/brand-kit/v2.2/`** (see `docs/brand-kit/README.md` for what differs from the repo). Check it before any brand decision.
- **Follow the Revent brand kit.** Colors come from the vendored `packages/ui/src/styles/brand-tokens.css`: use its variables, never raw hex values, and never sample colors by eye. Do not edit that file by hand; re-copy it from the kit.
- Brand type is Roboto (IBM Plex Sans Arabic for Arabic). White text goes only on `*-fill` tokens, such as `--brand-fill`. Copy is in sentence case.
- Embed `revent-lab-logo.svg` on light surfaces and `revent-lab-logo-dark.svg` on dark ones (both from the kit); never redraw, recolor, mirror or rotate it. If the palette lacks a color you need, ask instead of inventing one.
- `@repo/ui` keeps `react` as a peer dependency to avoid duplicate React copies.

## Before finishing a change

```sh
bunx turbo run lint format check-types build
```

Use `bun run format:fix` to fix formatting.

## Git hooks

Lefthook (`lefthook.yml`) runs on pre-commit: oxlint and oxfmt on staged files, plus `turbo run check-types`. Hooks install automatically on `bun install` (root `prepare` script). Fix failures instead of bypassing with `--no-verify`.
