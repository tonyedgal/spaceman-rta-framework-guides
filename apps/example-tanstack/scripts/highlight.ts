import { fileURLToPath } from 'node:url'

import { writeTokens } from '@guides/code/highlight'

import { snippets } from '../src/lib/snippets.ts'

await writeTokens(
  fileURLToPath(new URL('../src/generated/code-tokens.json', import.meta.url)),
  snippets,
)
