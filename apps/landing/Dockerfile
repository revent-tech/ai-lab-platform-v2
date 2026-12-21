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
# Base URL of the app's API (such as https://ailab.revent.store/api). The changelog is read from
# it at build time; without it the Markdown files are used.
ARG APP_API_URL
ENV APP_API_URL=$APP_API_URL
RUN bun run --cwd apps/landing build

FROM nginx:1.27-alpine
RUN rm /etc/nginx/conf.d/default.conf && mkdir -p /etc/nginx/snippets
COPY apps/landing/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY apps/landing/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /repo/apps/landing/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/healthz || exit 1
