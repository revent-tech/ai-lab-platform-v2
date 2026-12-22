# landing

Astro + React + TypeScript site for Revent AI Lab: static pages with React islands for the interactive parts. English lives at `/` and Arabic under `/ar/`. See the [root README](../../README.md) for repo-wide commands.

Copy `.env.example` to `.env`, then run from the repo root:

```sh
bunx turbo dev --filter=landing
```

- `src/pages` holds the routes, `src/routes` the page bodies and `src/components/islands` the hydrated parts.
- `src/locales/en.json` and `ar.json` hold every message; `bun run check-locales` fails when they drift.
- `astro.config.mjs` turns on `security.csp`, so each page carries its own hashed policy.

## Sentry

`src/sentry.client.ts` starts Sentry in the browser, and the integration in `astro.config.mjs` adds it to every page when `PUBLIC_SENTRY_DSN` is set. The options are in `src/lib/sentry-options.ts`. Errors carry the visitor's IP address, headers and URL parameters; form contents, cookies and Session Replay stay off. The security page (`security` in both locale files) describes what Sentry receives, so change its text along with these options. Islands do not import the SDK; a failed form post reaches it through `src/lib/events.ts`.

`src/posthog.client.ts` starts PostHog once the page is idle, in builds that have `PUBLIC_POSTHOG_KEY`. The dev server never loads it. The options are in `src/lib/posthog-options.ts`, and the SDK and its session recorder are bundled, so the CSP allows no outside scripts.

- **Events** are listed in `src/lib/events.ts`; report one with `track("name", { … })`. `src/lib/track-page.ts` reports page types, clicks on calls to action, videos (`data-track` on the `<video>`) and forms (`data-track` on the `<form>`) without changes to each component. Never put anything a visitor typed in a property.
- **Labels:** the PostHog project also holds the older app's events, so every event carries `app: landing-v2`, `environment` (from `PUBLIC_SENTRY_ENVIRONMENT`) and `language`. Filter on `app` in every PostHog insight.
- **Recordings** run in production only, with typing masked. Give an element that repeats typed text the `ph-no-capture` class. Addresses lose their query strings before anything is sent, as the security page says.

## App API

Each endpoint the landing calls is a function in `src/services`, taking a typed request and returning a typed promise. The base URLs come from the environment (see [.env.example](.env.example)).

| Function                                        | Endpoint                                                        | Called from                                    |
| ----------------------------------------------- | --------------------------------------------------------------- | ---------------------------------------------- |
| `getPricing`                                    | `GET public/pricing`                                            | Build and dev server (`pricing-plugin.mjs`)    |
| `getChangelog`                                  | `GET public/changelog`                                          | Build and dev server (`src/content.config.ts`) |
| `getPartnerTerms`                               | `GET public/partner-terms`                                      | Browser, partner application                   |
| `submitBespokeLead`, `submitPartnerApplication` | `POST public/bespoke-leads`, `POST public/partner-applications` | Browser, the two forms                         |

The site still builds and runs when the app cannot be reached, with a warning in the log: the pricing page says prices are unavailable, agent cards drop their plan label and the changelog is empty. `APP_API_URL` must still be set.
