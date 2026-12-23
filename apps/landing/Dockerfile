# syntax=docker/dockerfile:1

# Builds and serves the landing site. Build from the repository root, since the app depends on
# the workspace packages:
#
#   docker build -f apps/landing/Dockerfile -t ai-lab-landing .
#   docker run --rm -p 8080:80 ai-lab-landing

ARG BUN_VERSION=1.4.5

FROM oven/bun:${BUN_VERSION} AS build
WORKDIR /repo

# Install first, from the manifests alone, so this layer is reused until a dependency changes.
COPY package.json bun.lock ./
COPY apps/landing/package.json apps/landing/
COPY packages/ui/package.json packages/ui/
COPY packages/typescript-config/package.json packages/typescript-config/
# --ignore-scripts skips the root "prepare" script, which installs git hooks.
RUN bun install --frozen-lockfile --ignore-scripts

COPY packages packages
COPY apps/landing apps/landing
# Base URL of the app's API (such as https://ailab.revent.store/api). Required: the changelog is
# read from it at build time.
ARG APP_API_URL
ENV APP_API_URL=$APP_API_URL
# Per-environment URLs, all required and inlined at build time, so build once per environment:
# PUBLIC_APP_URL: origin of the product app (https://ailab.revent.store, or the staging app).
# PUBLIC_SITE_URL: origin of this site, for canonical links, the sitemap and robots.txt.
# PUBLIC_CDN_HOST: hostname of the media CDN that the changelog's images are served from.
ARG PUBLIC_APP_URL
ARG PUBLIC_SITE_URL
# PUBLIC_NOINDEX: optional, "true" on staging to block search engines.
ARG PUBLIC_CDN_HOST
# PUBLIC_TURNSTILE_SITE_KEY: optional, the Cloudflare Turnstile site key the app uses. Set it wherever the
# app has a TURNSTILE_SECRET_KEY, or the forms send no token and the app refuses every submission.
ARG PUBLIC_NOINDEX
ARG PUBLIC_TURNSTILE_SITE_KEY
ENV PUBLIC_APP_URL=$PUBLIC_APP_URL PUBLIC_SITE_URL=$PUBLIC_SITE_URL PUBLIC_CDN_HOST=$PUBLIC_CDN_HOST PUBLIC_NOINDEX=$PUBLIC_NOINDEX PUBLIC_TURNSTILE_SITE_KEY=$PUBLIC_TURNSTILE_SITE_KEY
# Sentry, all optional. Without PUBLIC_SENTRY_DSN the site ships no Sentry code.
# PUBLIC_SENTRY_ENVIRONMENT: "staging" on staging; defaults to "production".
# PUBLIC_SENTRY_RELEASE: the version errors are filed under, such as the commit SHA.
ARG PUBLIC_SENTRY_DSN
ARG PUBLIC_SENTRY_ENVIRONMENT
ARG PUBLIC_SENTRY_RELEASE
ENV PUBLIC_SENTRY_DSN=$PUBLIC_SENTRY_DSN PUBLIC_SENTRY_ENVIRONMENT=$PUBLIC_SENTRY_ENVIRONMENT PUBLIC_SENTRY_RELEASE=$PUBLIC_SENTRY_RELEASE
# PostHog, optional. Without PUBLIC_POSTHOG_KEY the site ships no PostHog code. Its events carry
# PUBLIC_SENTRY_ENVIRONMENT, and sessions are recorded only when that is "production".
ARG PUBLIC_POSTHOG_KEY
ENV PUBLIC_POSTHOG_KEY=$PUBLIC_POSTHOG_KEY
# SENTRY_AUTH_TOKEN is a build secret, not an argument, so it stays out of the image's history.
# With it, the build uploads source maps to Sentry and deletes them from dist.
RUN --mount=type=secret,id=SENTRY_AUTH_TOKEN,env=SENTRY_AUTH_TOKEN \
  bun run --cwd apps/landing build

FROM nginx:1.27-alpine
RUN rm /etc/nginx/conf.d/default.conf && mkdir -p /etc/nginx/snippets
COPY apps/landing/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY apps/landing/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /repo/apps/landing/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/healthz || exit 1
