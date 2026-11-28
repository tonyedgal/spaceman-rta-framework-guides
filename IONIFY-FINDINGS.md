# Ionify findings

Tested on 2026-11-27 with `@ionify/ionify` 0.1.38, pnpm 10.18.3, Node on macOS (arm64).
The goal was to build all three framework guides with `ionify build` and keep the
native build for any guide Ionify could not build.

## Result

| Guide            | `ionify build`                                                             | Shipped build                           |
| ---------------- | -------------------------------------------------------------------------- | --------------------------------------- |
| example-vite     | Builds after one workaround, but the output is unstyled and ignores `base` | `vite build`                            |
| example-next     | Fails                                                                      | `next build` (static export)            |
| example-tanstack | Fails                                                                      | `vite build` (TanStack Start prerender) |

The monorepo itself works with Ionify: it finds the pnpm workspace and keeps one
shared `.ionify/` state directory at the root.

## What was tried

### Scaffold

```sh
pnpm create ionify@latest app --monorepo --template basic --pm pnpm --yes
```

- The scaffold creates `apps/web`, `packages/ui`, `packages/utils`, turbo, eslint, prettier and husky. This repository copies the pnpm workspace and turbo parts.
- With pnpm 12 the install step stops with `ERR_PNPM_IGNORED_BUILDS` for `@swc/core` and `esbuild`. The scaffold prints "Dependency install failed" but still reports "Done". It could add `onlyBuiltDependencies` (or `allowBuilds`) for its own native deps.

### example-vite

1. `ionify build` with `entry: '/src/main.tsx'` and `resolve.alias: { '@': './src' }`:
   `Error: Bundler error: load_transformed failed`. The error names no file.
2. Bisecting with a one-line entry showed the cause: any import through the `@` alias
   fails. Every form failed: `'./src'`, `'/src'`, `'src'`, an absolute path, and an `'@/'` key.
   React, react-router, motion, Radix, lucide, clsx, tailwind-merge, CSS imports and
   `.webp` imports all built on their own.
3. After changing the app to relative imports, the build finishes:
   - first build: `Build complete in 1843ms`, `Build total in 6112ms` (about 6.4 s wall time);
   - unchanged rebuild: `Build complete in 8ms`, `Build total in 16ms` (about 0.3 s wall time);
   - for comparison, `vite build` takes about 0.34 s to bundle (about 2.5 s wall time).
4. The output does not work as the guide:
   - **Tailwind is not compiled.** The CSS file starts with the raw `@import 'tailwindcss';` and has no utility classes. Ionify has no equivalent of `@tailwindcss/vite`. The page renders, but unstyled.
   - **`base` is ignored.** Assets are written as `/assets/...` and `/chunks/...` and not as `/guides/vite/...`, so the app cannot be served from a sub-path.
5. `ionify migrate` (Vite → Ionify) has two problems:
   - The config it writes imports `defineConfig` from `"ionify"`, and it adds `"ionify": "latest"` to `devDependencies`. On npm, `ionify` is an unrelated package (`1.0.0`, "Material Notifications"). Installing it would add a stranger's package to the project. The import should be `@ionify/ionify`.
   - The report correctly warns that the three `@tailwindcss/vite` plugins are not mapped.

Reproduce with `pnpm build:vite:ionify`. `apps/example-vite/ionify.config.ts` is kept for that.

### example-next

```ts
export default defineConfig({ entry: '/src/app/page.tsx' })
```

`Error: Bundler error: load_transformed failed` (the app uses the `@/` alias). Even
with the alias fixed, Ionify has no App Router support: no server components,
`'use client'` boundaries, `next/font`, `next/image`, metadata or static export. Next.js
keeps `next build`.

### example-tanstack

```ts
export default defineConfig({ entry: '/src/router.tsx' })
```

`Error: [deps] DPL did not admit the optimized generation (dpl-runtime-demand-uncovered, checked=0, detail=runtime import '@tanstack/react-router' has no active DPL publication)`.
TanStack Start also needs its Vite plugin for file routes, server functions and
prerendering, which Ionify does not run. It keeps `vite build`.

### example-ionify (added 2026-11-28)

A plain React app with no alias and no Tailwind, in [`apps/example-ionify`](./apps/example-ionify). It builds with `ionify build` and runs: the theme script applies a saved dark theme before React, and the toggle works.

- **Packages outside the workspace fail.** With the theme package installed through `link:` (a symlink to a folder outside this repository), every import of it failed with the same `load_transformed failed`. React alone built. Installing the same folder with `file:`, so it sits inside `node_modules/.pnpm`, fixed it.
- **The source entry tag stays in the output.** The built `index.html` keeps `<script type="module" src="./src/main.tsx">` next to the generated entry, so every page load requests a file that does not exist (a 404).

## Suggestions for the Ionify author

1. Support `resolve.alias` the way Vite does (`'@': '/src'` and tsconfig `paths`), or name the module that failed in `load_transformed failed`.
2. Add Tailwind CSS v4 support, or a plugin hook that `@tailwindcss/vite` could use. Most React apps scaffolded today depend on it.
3. Honor `base`, or document the option that sets the public path.
4. Fix `ionify migrate` to import from `@ionify/ionify` and to add `@ionify/ionify`, not `ionify`.
5. Make the scaffold's install work under pnpm's build-script approval.
6. State which frameworks are supported. The docs imply Vite-style SPAs. A line saying Next.js and TanStack Start are not supported yet would save time.
7. Resolve packages that are symlinked from outside the workspace, the way `pnpm link` sets them up.
8. Replace the source entry `<script>` in `index.html` with the built entry instead of keeping both.
