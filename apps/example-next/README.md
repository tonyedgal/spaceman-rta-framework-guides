# Next.js guide

Live: https://rta.spaceman.sh/guides/next/

Next.js App Router setup for `@space-man/react-theme-animation`.

- `src/components/theme/theme-provider.tsx` is a `'use client'` wrapper around `ThemeProvider`. It renders the pre-hydration script, so the page never flashes the wrong theme.
- `src/app/layout.tsx` stays a server component and sets `suppressHydrationWarning` on `<html>`.
- `src/app/globals.css` holds the light, `.dark` and `.theme-*` variables and an `@source` line for the prebuilt controls.

The app builds as a static export (`output: 'export'`) under the `/guides/next` base path.

```sh
pnpm --filter example-next dev    # http://localhost:5181/guides/next/
pnpm --filter example-next build  # out/ and deploy/guides/next/
```
