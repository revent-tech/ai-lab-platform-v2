# landing

Astro + React + TypeScript site for Revent AI Lab: static pages with React islands for the interactive parts. English lives at `/` and Arabic under `/ar/`. See the [root README](../../README.md) for repo-wide commands.

```sh
bunx turbo dev --filter=landing
```

- `src/pages` holds the routes, `src/routes` the page bodies and `src/components/islands` the hydrated parts.
- `src/locales/en.json` and `ar.json` hold every message; `bun run check-locales` fails when they drift.
- `astro.config.mjs` turns on `security.csp`, so each page carries its own hashed policy.
