import React from 'react'

import { useCopy } from './copy.ts'
import { CheckIcon } from './icons/CheckIcon.tsx'
import { CopyIcon } from './icons/CopyIcon.tsx'

const copyLabels = {
  idle: 'Copy prompt',
  copied: 'Copied',
  failed: 'Copy failed',
} as const

export function CopyPromptButton({
  prompt,
}: Readonly<{ prompt: string }>): React.JSX.Element {
  const { state, copy } = useCopy()

  return (
    <button
      type='button'
      onClick={() => {
        copy(prompt)
      }}
      className='press btn btn-primary min-w-32 max-md:w-full'
    >
      {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
      <span aria-live='polite'>{copyLabels[state]}</span>
    </button>
  )
}
