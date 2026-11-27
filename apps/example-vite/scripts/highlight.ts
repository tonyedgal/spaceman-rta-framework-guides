import { fileURLToPath } from 'node:url'

import { writeGuideTokens } from '@guides/page/highlight'

const file = (path: string): string =>
  fileURLToPath(new URL(`../${path}`, import.meta.url))

const headScript = (html: string): string => {
  const match = /^ {4}<script>\n[\s\S]*?\n {4}<\/script>/m.exec(html)

  if (match === null) throw new Error('index.html has no inline theme script')

  return match[0].replace(/^ {4}/gm, '')
}

await writeGuideTokens(
  'vite',
  {
    provider: { path: file('src/main.tsx') },
    root: { path: file('index.html'), pick: headScript },
    toggle: { path: file('src/components/theme-toggle.tsx') },
  },
  file('src/generated/guide-code.json'),
)
