import React from 'react'

import { Inline } from './Inline.tsx'

export function Paragraph({
  text,
}: Readonly<{ text: string }>): React.JSX.Element {
  return (
    <p className='text-ink-11 text-sm text-pretty'>
      <Inline text={text} />
    </p>
  )
}
