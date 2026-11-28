import { fileURLToPath } from 'node:url'

import { writeGuideTokens } from '@guides/page/highlight'

const file = (path: string): string =>
  fileURLToPath(new URL(`../${path}`, import.meta.url))

await writeGuideTokens(
  'vite',
  {
    provider: { path: file('src/main.tsx') },
    root: { path: file('vite.config.ts') },
    toggle: { path: file('src/components/theme-toggle.tsx') },
  },
  file('src/generated/guide-code.json'),
)
