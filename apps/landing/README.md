# landing

Astro + React + TypeScript site for Revent AI Lab: static pages with React islands for the interactive parts. English lives at `/` and Arabic under `/ar/`. See the [root README](../../README.md) for repo-wide commands.

Copy `.env.example` to `.env`, then run from the repo root:

```sh
bunx turbo dev --filter=landing
```

- `src/pages` holds the routes, `src/routes` the page bodies and `src/components/islands` the hydrated parts.
- `src/locales/en.json` and `ar.json` hold every message; `bun run check-locales` fails when they drift.
- `astro.config.mjs` turns on `security.csp`, so each page carries its own hashed policy.

## App API

Each endpoint the landing calls is a function in `src/services`, taking a typed request and returning a typed promise. The base URLs come from the environment (see [.env.example](.env.example)).

| Function                                        | Endpoint                                                        | Called from                                    |
| ----------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------- |
| `getPricing`                                    | `GET public/pricing`                                            | Build and dev server (`pricing-plugin.mjs`)    |
| `getChangelog`                                  | `GET public/changelog`                                          | Build and dev server (`src/content.config.ts`) |
| `getPartnerTerms`                               | `GET public/partner-terms`                                      | Browser, partner application                   |
| `submitBespokeLead`, `submitPartnerApplication` | `POST public/bespoke-leads`, `POST public/partner-applications` | Browser, the two forms                         |

The site still builds and runs when the app cannot be reached, with a warning in the log: the pricing page says prices are unavailable, agent cards drop their plan label and the changelog is empty. `APP_API_URL` must still be set.
