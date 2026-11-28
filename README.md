# Spaceman React Theme Animation framework guides

Three small apps that show how to set up
[`@space-man/react-theme-animation`](https://www.npmjs.com/package/@space-man/react-theme-animation)
in each framework it supports, plus one plain React example per build tool.

- Library site: https://rta.spaceman.sh
- Library source: https://github.com/tonyedgal/spaceman-react-theme-animation

| Guide                | Live                                     | Source                                             | Setup                                                             |
| -------------------- | ---------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------------- |
| Next.js (App Router) | https://rta.spaceman.sh/guides/next/     | [`apps/example-next`](./apps/example-next)         | `ThemeProvider` in a client wrapper, pre-hydration script         |
| Vite (React SPA)     | https://rta.spaceman.sh/guides/vite/     | [`apps/example-vite`](./apps/example-vite)         | `ViteThemeProvider`, `themeScript()` Vite plugin                  |
| TanStack Start       | https://rta.spaceman.sh/guides/tanstack/ | [`apps/example-tanstack`](./apps/example-tanstack) | `TanStackStartThemeScript` + `TanStackThemeProvider`, prerendered |

Each guide is one page in the rta.spaceman.sh design: the light, dark and system modes
with a live switch, the framework adapter code (read from the app's own files at build
time), a theme toggle, the install command, and a Get started button that opens the
agent setup prompt. The shared page lives in [`packages/page`](./packages/page) and the
build-time shiki highlighting in [`packages/code`](./packages/code).

## Build tool examples

Small React apps without a framework, one per build tool. Each one uses
`ViteThemeProvider` and adds the theme script to the start of `<head>`, so a saved dark
theme never flashes light. These live in the repository only and are not deployed.

| Build tool | Source                                           | How the script gets into `<head>`                      | Dev port |
| ---------- | ------------------------------------------------ | ------------------------------------------------------ | -------- |
| Ionify     | [`apps/example-ionify`](./apps/example-ionify)   | `scripts/html.mjs` writes `index.html` from a template | 5184     |
| Rspack     | [`apps/example-rspack`](./apps/example-rspack)   | `templateContent` of `HtmlRspackPlugin`                | 5185     |
| Rsbuild    | [`apps/example-rsbuild`](./apps/example-rsbuild) | `html.tags` in `rsbuild.config.ts`                     | 5186     |
| webpack    | [`apps/example-webpack`](./apps/example-webpack) | `templateContent` of `html-webpack-plugin`             | 5187     |
| Parcel     | [`apps/example-parcel`](./apps/example-parcel)   | `scripts/html.mjs` writes `index.html` from a template | 5188     |
| esbuild    | [`apps/example-esbuild`](./apps/example-esbuild) | `build.mjs` writes `dist/index.html`                   | 5189     |
| Bun        | [`apps/example-bun`](./apps/example-bun)         | `scripts/html.mjs` writes `index.html` from a template | 5190     |
| Farm       | [`apps/example-farm`](./apps/example-farm)       | `themeScript()` in `vitePlugins`                       | 5191     |

Run one with `pnpm --filter example-<tool> dev` or `pnpm --filter example-<tool> build`.

## Local theme package

Until the next release, the workspace installs the theme package from the local
checkout at `../worktrees/spaceman-landing/packages/react-theme-animation` (see
`overrides` in `pnpm-workspace.yaml`). It uses `file:`, not `link:`, so React resolves
once from each app. After you rebuild the package, run `pnpm install` again to copy the
new build. Switch the override back to the published version once it is released.

## Run a guide

The repository is a pnpm workspace, with turbo running tasks across the apps.

```sh
pnpm install
pnpm dev:next      # http://localhost:5181/guides/next/
pnpm dev:vite      # http://localhost:5182/guides/vite/
pnpm dev:tanstack  # http://localhost:5183/guides/tanstack/
```

```sh
pnpm build
pnpm typecheck
pnpm lint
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
