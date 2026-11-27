import { fileURLToPath } from 'node:url'

import { writeGuideTokens } from '@guides/page/highlight'

const file = (path: string): string =>
  fileURLToPath(new URL(`../${path}`, import.meta.url))

await writeGuideTokens(
  'next',
  {
    provider: { path: file('src/app/providers.tsx') },
    root: { path: file('src/app/layout.tsx') },
    toggle: { path: file('src/components/theme-toggle.tsx') },
  },
  file('src/generated/guide-code.json'),
)
