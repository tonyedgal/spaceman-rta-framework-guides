# TanStack Start guide

Live: https://rta.spaceman.sh/guides/tanstack/

TanStack Start setup for `@space-man/react-theme-animation`, using the pre-hydration script.

- `src/routes/__root.tsx` renders `TanStackStartThemeScript` in the head and wraps the app in `TanStackThemeProvider`. Both use `systemThemeMode="js"`.
- `vite.config.ts` turns on prerendering under the `/guides/tanstack` base path, so the page is static HTML.
- `src/components/theme-toggle.tsx` is the toggle the page documents and runs.

For the cookie-based SSR setup, read the [TanStack Start setup guide](https://github.com/tonyedgal/spaceman-react-theme-animation/blob/main/packages/react-theme-animation/docs/tanstack-start-setup.md).

```sh
pnpm --filter example-tanstack dev    # http://localhost:5183/guides/tanstack/
pnpm --filter example-tanstack build  # dist/client and deploy/guides/tanstack/
```
