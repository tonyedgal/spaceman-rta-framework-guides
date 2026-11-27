# Vite guide

Live: https://rta.spaceman.sh/guides/vite/

Vite React SPA setup for `@space-man/react-theme-animation`.

- `index.html` has a small inline script that reads the saved theme and sets the `.dark` and `.theme-*` classes before the bundle loads.
- `src/main.tsx` wraps the app in `ViteThemeProvider`. It uses the `theme` and `color-theme` storage keys, the same keys the inline script reads.
- `src/components/theme-toggle.tsx` is the toggle the page documents and runs.
- `src/styles.css` imports the shared page tokens and code colours.

```sh
pnpm --filter example-vite dev    # http://localhost:5182/guides/vite/
pnpm --filter example-vite build  # dist/ and deploy/guides/vite/
```

`ionify.config.ts` is kept for the Ionify experiment. See `IONIFY-FINDINGS.md` at the repository root.
