# Next.js guide

Live: https://rta.spaceman.sh/guides/next/

Next.js App Router setup for `@space-man/react-theme-animation`.

- `src/app/providers.tsx` is a `'use client'` wrapper around `ThemeProvider`. It renders the pre-hydration script, so the page never flashes the wrong theme.
- `src/components/theme-toggle.tsx` is the toggle the page documents and runs.
- `src/app/layout.tsx` stays a server component and sets `suppressHydrationWarning` on `<html>`.
- `src/app/globals.css` imports the shared page tokens and code colours.

The app builds as a static export (`output: 'export'`) under the `/guides/next` base path.

```sh
pnpm --filter example-next dev    # http://localhost:5181/guides/next/
pnpm --filter example-next build  # out/ and deploy/guides/next/
```
