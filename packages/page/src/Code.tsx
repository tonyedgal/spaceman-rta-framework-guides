import { CodeBlock } from '@guides/code/CodeBlock'
import React from 'react'

import type { GuideCode } from './types.ts'

export function Code({
  code,
  id,
  caption,
}: Readonly<{
  code: GuideCode
  id: string
  caption?: string
}>): React.JSX.Element | null {
  const entry = code[id]

  if (entry === undefined) return null

  return (
    <CodeBlock
      tokens={entry.tokens}
      code={entry.code}
      caption={caption}
      lineNumbers={entry.tokens.length > 1}
      className='rounded-[var(--radius-container)]'
    />
  )
}
