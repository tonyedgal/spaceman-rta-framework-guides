import * as Dialog from '@radix-ui/react-dialog'
import { clsx } from 'clsx'
import React from 'react'

import type { GuideId } from './content.ts'
import { CopyPromptButton } from './CopyPromptButton.tsx'
import { getPrompt } from './prompts.ts'
import { SheetHandle } from './SheetHandle.tsx'
import { text } from './text.ts'
import type { GuideCode } from './types.ts'

export function PromptPanel({
  phone,
  guide,
  code,
  onClose,
  onDragStart,
}: Readonly<{
  phone: boolean
  guide: GuideId
  code: GuideCode
  onClose: () => void
  onDragStart: (event: Readonly<React.PointerEvent>) => void
}>): React.JSX.Element {
  const prompt = getPrompt(guide)
  const tokens = code[`prompt-${guide}`]?.tokens ?? []

  return (
    <>
      {phone ? (
        <SheetHandle onClose={onClose} onDragStart={onDragStart} />
      ) : null}
      <header
        className={clsx(
          'flex flex-col gap-1 px-5',
          phone ? 'touch-none pb-4' : 'pt-5 pb-4',
        )}
        onPointerDown={(event) => {
          if (phone) onDragStart(event)
        }}
      >
        <Dialog.Title className='text-ink-12 text-base'>
          {text.dialogTitle}
        </Dialog.Title>
        <Dialog.Description className='text-ink-11 text-sm'>
          {text.dialogLead}
        </Dialog.Description>
      </header>
      <div className='flex min-h-0 flex-1 flex-col gap-3 px-5'>
        <pre
          data-code=''
          tabIndex={0}
          aria-label={text.prompt}
          className='m-0 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-[var(--radius-container)] p-4 font-mono text-xs leading-5 break-words whitespace-pre-wrap max-md:max-h-[44dvh] md:max-h-80'
        >
          {tokens.map((line) => (
            <span key={line.k} className='block min-h-5'>
              {line.t.map((token) => (
                <span key={token.k} style={token.s}>
                  {token.c}
                </span>
              ))}
            </span>
          ))}
        </pre>
      </div>
      <footer className='flex gap-2 px-5 pt-4 pb-5 max-md:flex-col-reverse max-md:pb-2'>
        <Dialog.Close className='press btn btn-secondary max-md:w-full md:mr-auto'>
          {text.close}
        </Dialog.Close>
        <CopyPromptButton prompt={prompt} />
      </footer>
    </>
  )
}
