# Spaceman React Theme Animation framework guides

Three small apps that show how to set up
[`@space-man/react-theme-animation`](https://www.npmjs.com/package/@space-man/react-theme-animation)
in each framework it supports. Each guide uses the published npm package, so you can
copy the setup straight into your own project.

- Library site: https://rta.spaceman.sh
- Library source: https://github.com/tonyedgal/spaceman-react-theme-animation

| Guide                | Live                                     | Source                                             | Setup                                                             |
| -------------------- | ---------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------- |
| Next.js (App Router) | https://rta.spaceman.sh/guides/next/     | [`apps/example-next`](./apps/example-next)         | `ThemeProvider` in a client wrapper, pre-hydration script         |
| Vite (React SPA)     | https://rta.spaceman.sh/guides/vite/     | [`apps/example-vite`](./apps/example-vite)         | `ViteThemeProvider`, inline script in `index.html`                |
| TanStack Start       | https://rta.spaceman.sh/guides/tanstack/ | [`apps/example-tanstack`](./apps/example-tanstack) | `TanStackStartThemeScript` + `TanStackThemeProvider`, prerendered |

Each guide is one page in the rta.spaceman.sh design: the light, dark and system modes
with a live switch, the framework adapter code (read from the app's own files at build
time), a theme toggle, the install command, and a Get started button that opens the
agent setup prompt. The shared page lives in [`packages/page`](./packages/page) and the
build-time shiki highlighting in [`packages/code`](./packages/code).

## Run a guide

The repository is a pnpm workspace. It is set up as an [Ionify](https://ionify.cloud)
monorepo, with turbo running tasks across the apps.

```sh
pnpm install
pnpm dev:next      # http://localhost:5181/guides/next/
pnpm dev:vite      # http://localhost:5182/guides/vite/
pnpm dev:tanstack  # http://localhost:5183/guides/tanstack/
```

```sh
pnpm build
pnpm typecheck
pnpm format
```

## Hosting

Every guide builds to static files and is served from Cloudflare as static assets,
with no Worker code. Each app has a `wrangler.jsonc` that routes
`rta.spaceman.sh/guides/<name>/*` to its own assets. The build copies the output into
`deploy/guides/<name>/`, because Cloudflare matches the full request path.

```sh
pnpm deploy:next
pnpm deploy:vite
pnpm deploy:tanstack
```

## Ionify

[IONIFY-FINDINGS.md](./IONIFY-FINDINGS.md) records what happened when each guide was
built with `ionify build`.
