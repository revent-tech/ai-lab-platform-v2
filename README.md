# AI Lab Platform v2

A [Turborepo](https://turborepo.dev/) monorepo using [Bun](https://bun.sh/) workspaces. The landing is built with [Astro](https://astro.build/) and React; the product app will use [Vite](https://vite.dev/) and React.

## Requirements

- Node.js >= 24
- Bun 1.4.5

```sh
bun install
```

## Structure

| Path                         | Description                                                         |
| ---------------------------- | ------------------------------------------------------------------- |
| `apps/landing`               | Astro + React + TypeScript landing page (Revent AI Lab)             |
| `apps/brand-guide`           | Brand guide: the brand and every `@repo/ui` component, live         |
| `packages/ui`                | Shared shadcn-style components, brand tokens and theme (`@repo/ui`) |
| `packages/typescript-config` | Shared `tsconfig` presets: `base`, `react-library`, `vite-react`    |

New apps go in `apps/*`, shared packages in `packages/*`. Everything is TypeScript.

## Tooling

- [Turborepo](https://turborepo.dev/) for task orchestration and caching
- [Astro](https://astro.build/) for the landing's dev server and builds
- [Vite](https://vite.dev/) for the product app (planned)
- [TypeScript](https://www.typescriptlang.org/) for type checking
- [Vitest](https://vitest.dev/) for unit tests and coverage (the landing's report is written to `apps/landing/coverage/`)
- [Tailwind CSS v4](https://tailwindcss.com/) for styling, with [shadcn](https://ui.shadcn.com/)-style components built on Radix
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting (`.oxlintrc.json`)
- [oxfmt](https://oxc.rs/docs/guide/usage/formatter) for formatting (`.oxfmtrc.json`)

Git hooks ([lefthook](https://lefthook.dev/), `lefthook.yml`) check staged files and types on every commit; they install on `bun install`.

Linting and formatting run as [root tasks](https://turborepo.dev/docs/guides/tools/oxc) over the whole repo, not per package.

## Styling and brand

Style with Tailwind utility classes. Keep CSS files to theme tokens, `@font-face` and base typography (`apps/landing/src/styles/global.css`).

- **Reusable primitives** (button, badge, dialog, accordion) live in `packages/ui/src/components`. Page-specific components stay in `apps/landing`.
- **Brand guide:** `bun run --cwd apps/brand-guide dev` opens the guide, built from `@repo/ui` itself, with each example's code. It also covers marketing, video, reels and a prompt library; add a prompt as a Markdown file, as `apps/brand-guide/src/prompts/README.md` explains. It replaces the kit's own component pages.
- **Brand kit:** the Revent kit's source files are in `docs/brand-kit/v2.2/`; see [docs/brand-kit/README.md](docs/brand-kit/README.md) for what differs from the repo. Check it before any brand decision.
- **Brand tokens** are vendored in `packages/ui/src/styles/brand-tokens.css`. Use its variables (`var(--color-brand-indigo)`, `--gradient-brand`, ...) instead of raw hex values, and do not edit it by hand. Kit v2.2 no longer ships that file, so when the kit changes, update its values from the kit's `Source/brand-tokens.json`.
- **Theme:** light and dark, set as `data-theme` on `<html>`. It follows the system setting until the visitor chooses, and the choice is shared with the app (`revent.theme`). `packages/ui/src/styles/globals.css` maps the shadcn variable names onto the kit's semantic tokens.
- **Type:** Manrope for headlines, DM Sans for body and UI, IBM Plex Sans Arabic for Arabic. Font files are vendored from the kit in `apps/landing/public/fonts`.
- **Logo:** embed `apps/landing/public/media/revent-lab-logo.svg` on light surfaces and `revent-lab-logo-dark.svg` on dark ones (both from the kit). Never redraw or recolor them.

## Commands

Run from the repo root:

```sh
bun run dev          # start all apps in dev mode (turbo)
bun run build        # build everything (turbo)
bun run check-types  # type-check all packages (turbo)
bun run test          # unit tests (turbo)
bun run test:coverage # unit tests with coverage thresholds (turbo)
bun run test:watch    # unit tests in watch mode
bun run lint         # oxlint
bun run lint:fix     # oxlint --fix
bun run format       # oxfmt --check
bun run format:fix   # oxfmt (write)
```

`turbo run lint` and `turbo run format` also work and are cached.

Target one workspace with a [filter](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters):

```sh
bunx turbo dev --filter=landing
bunx turbo build --filter=landing
```

## Adding a web app

1. Scaffold a Vite React TS app in `apps/<name>` (`bun create vite`). Astro is only for the landing.
2. Extend `@repo/typescript-config/vite-react.json` in its `tsconfig.app.json`.
3. Give it `dev`, `build` (output to `dist/`) and `check-types` scripts. Do not add per-app lint or format scripts.
4. Run `bun install` from the root.

## Deployment

The landing is deployed on [Dokploy](https://dokploy.com/) as the **Landing** application in the **AI Platform** project.

- **Source:** GitHub `revent-tech/ai-lab-platform-v2`, branch `main`.
- **Build:** Dockerfile `apps/landing/Dockerfile`, build context `/` (the repo root). It builds the static site with Bun and serves `dist/` with nginx on port 80. Nginx only sets `frame-ancestors`; the rest of the CSP comes from Astro.
- **Auto deploy:** off. Pushing to `main` does not deploy; deploy by hand (see below).
- **App data:** the build argument `APP_API_URL` is required: set it to the app's API base, `https://ailab.revent.store/api`. The build reads plans, prices, agent tiers and the plan comparison from its `public/pricing` endpoint, so a price change needs a new deploy. If that fails or has an unexpected shape, the site is built without prices: the pricing page says they are unavailable and agent cards drop their plan label. It also reads `/changelog` and the home page's updates from its `public/changelog` endpoint, in English and Arabic, and copies their images into the site; without `APP_API_URL` the build stops, but if the endpoint fails the changelog is left empty. Check the build log for these warnings. The changelog changes only when the landing is rebuilt, so deploy after publishing a new edition. Locally, copy `apps/landing/.env.example` to `apps/landing/.env` (`bun run dev` needs it too).
- **Environment URLs:** build arguments `PUBLIC_APP_URL` (the app's origin), `PUBLIC_SITE_URL` (this site's origin, used for canonical links, sitemap and robots.txt) and `PUBLIC_CDN_HOST` (the media CDN's hostname) are required too. Staging and production differ only in these and `APP_API_URL`; values are inlined at build time, so each environment is its own build. Set `PUBLIC_TURNSTILE_SITE_KEY` (the Cloudflare Turnstile site key the app uses) wherever the app has a `TURNSTILE_SECRET_KEY`: the forms render the check only when it is set, and the app refuses submissions without a token. Set the optional `PUBLIC_NOINDEX=true` on staging: pages get a `noindex` tag and `robots.txt` disallows everything. See `apps/landing/.env.example`.
- **Films:** the MP4s are not in the repo. They are in the R2 bucket `ai-lab-media` (EU jurisdiction, so Wrangler needs `-J eu`), served from `https://media.reventailab.com` (`src/lib/media.ts`) under the paths they had on the site, such as `/media/tour/en-dark.mp4`. Posters and captions stay in `apps/landing/public/media`. Browsers may cache a film for a month, so when you replace one, change its `?v=` in the component too.
- **Sentry:** optional. Set the build argument `PUBLIC_SENTRY_DSN` to report browser errors, traces (10% of page loads) and failed form posts to the `ai-lab-landing` project; without it the pages carry no Sentry code. Also set `PUBLIC_SENTRY_ENVIRONMENT=staging` on staging, and `PUBLIC_SENTRY_RELEASE` to the commit SHA if you want errors filed by version. For readable stack traces, give the build an organization auth token as the build **secret** `SENTRY_AUTH_TOKEN` (not a build argument, which would stay in the image history): the build then uploads source maps and deletes them from `dist/`.
- **PostHog:** optional. Set the build argument `PUBLIC_POSTHOG_KEY` to the project key for page views, clicks and page speed; without it the pages carry no PostHog code. Session recordings run only where `PUBLIC_SENTRY_ENVIRONMENT` is `production` or unset, so set that to `staging` on staging.
- **Live site:** <https://ailab.revent.store>

To build and run the image locally:

```sh
docker build -f apps/landing/Dockerfile -t ai-lab-landing .
docker run --rm -p 8080:80 ai-lab-landing
```

To deploy, use **Deploy** on the application in the Dokploy dashboard, or call the API with a key from a git-ignored `.env`:

```sh
set -a && . ./.env && set +a   # defines DOKPLOY_API_KEY
curl -X POST -H "x-api-key: $DOKPLOY_API_KEY" -H "content-type: application/json" \
  -d '{"applicationId":"<application id>"}' "$DOKPLOY_URL/api/application.deploy"
```

`DOKPLOY_URL` is the Dokploy panel address and the application id is in the application's URL in the dashboard. Never commit the API key; `.env` is git-ignored.

### Brand guide

The guide is a separate application with its own image. It takes no build arguments or secrets.

- **Source:** the same repository, Dockerfile `apps/brand-guide/Dockerfile`, build context `/` (the repo root), port 80.
- **Access:** the image has no sign-in of its own, so anyone with the address can open it. Protect it in Dokploy (the application's **Advanced** tab, **Security**) or in front of the domain. It tells search engines not to index it.

```sh
docker build -f apps/brand-guide/Dockerfile -t brand-guide .
docker run --rm -p 8081:80 brand-guide
```

## Useful links

- [Turborepo tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Configuration reference](https://turborepo.dev/docs/reference/configuration)
