# syntax=docker/dockerfile:1

# Builds and serves the brand guide. Build from the repository root, since the guide reads the
# workspace packages, the brand kit and the landing's posters:
#
#   docker build -f apps/brand-guide/Dockerfile -t brand-guide .
#   docker run --rm -p 8081:80 brand-guide

ARG BUN_VERSION=1.4.5

FROM oven/bun:${BUN_VERSION} AS build
WORKDIR /repo

# Install first, from the manifests alone, so this layer is reused until a dependency changes.
COPY package.json bun.lock ./
COPY apps/brand-guide/package.json apps/brand-guide/
COPY packages/ui/package.json packages/ui/
COPY packages/typescript-config/package.json packages/typescript-config/
# --ignore-scripts skips the root "prepare" script, which installs git hooks.
RUN bun install --frozen-lockfile --ignore-scripts

COPY packages packages
COPY docs/brand-kit docs/brand-kit
COPY apps/landing/public/media apps/landing/public/media
COPY apps/brand-guide apps/brand-guide
RUN bun run --cwd apps/brand-guide build

FROM nginx:1.27-alpine
RUN rm /etc/nginx/conf.d/default.conf && mkdir -p /etc/nginx/snippets
COPY apps/brand-guide/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY apps/landing/nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /repo/apps/brand-guide/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/healthz || exit 1
