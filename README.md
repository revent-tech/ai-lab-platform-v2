# AI Lab Platform v2

A [Turborepo](https://turborepo.dev/) monorepo using [Bun](https://bun.sh/) workspaces. Web apps are built with [Vite](https://vite.dev/) and React.

## Requirements

- Node.js >= 24
- Bun 1.4.5

```sh
bun install
```

## Structure

| Path                         | Description                                                      |
| ---------------------------- | ---------------------------------------------------------------- |
| `apps/landing`               | Vite + React + TypeScript landing app                            |
| `packages/ui`                | Shared React component library (`@repo/ui`)                      |
| `packages/typescript-config` | Shared `tsconfig` presets: `base`, `react-library`, `vite-react` |

New apps go in `apps/*`, shared packages in `packages/*`. Everything is TypeScript.

## Tooling

- [Turborepo](https://turborepo.dev/) for task orchestration and caching
- [Vite](https://vite.dev/) for web app dev server and builds
- [TypeScript](https://www.typescriptlang.org/) for type checking
- [oxlint](https://oxc.rs/docs/guide/usage/linter) for linting (`.oxlintrc.json`)
- [oxfmt](https://oxc.rs/docs/guide/usage/formatter) for formatting (`.oxfmtrc.json`)

Git hooks ([lefthook](https://lefthook.dev/), `lefthook.yml`) check staged files and types on every commit; they install on `bun install`.

Linting and formatting run as [root tasks](https://turborepo.dev/docs/guides/tools/oxc) over the whole repo, not per package.

## Commands

Run from the repo root:

```sh
bun run dev          # start all apps in dev mode (turbo)
bun run build        # build everything (turbo)
bun run check-types  # type-check all packages (turbo)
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

1. Scaffold a Vite React TS app in `apps/<name>` (`bun create vite`).
2. Extend `@repo/typescript-config/vite-react.json` in its `tsconfig.app.json`.
3. Give it `dev`, `build` (output to `dist/`) and `check-types` scripts. Do not add per-app lint or format scripts.
4. Run `bun install` from the root.

## Useful links

- [Turborepo tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Configuration reference](https://turborepo.dev/docs/reference/configuration)
