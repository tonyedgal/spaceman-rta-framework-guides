import type { CodeLine } from '@guides/code/types'
import * as Dialog from '@radix-ui/react-dialog'
import { clsx } from 'clsx'
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
} from 'motion/react'
import React, { useState } from 'react'

import { guides } from './content.ts'
import type { GuideId } from './content.ts'
import { useCopy } from './copy.ts'
import { CheckIcon, CopyIcon } from './icons.tsx'
import { dialogMotion, shouldCloseSheet, useIsPhone } from './motion.ts'
import { getPrompt } from './prompts.ts'
import { Segmented } from './Segmented.tsx'

export type GuideCode = Readonly<
  Record<
    string,
    { readonly code: string; readonly tokens: readonly CodeLine[] }
  >
>

const frameworkOptions = guides.map((item) => ({
  value: item.id,
  label: item.label,
}))

const overlayIn = { opacity: 1, transition: { duration: 0.2 } }

const overlayOut = { opacity: 0, transition: { duration: 0.2 } }

const copyLabels = {
  idle: 'Copy prompt',
  copied: 'Copied',
  failed: 'Copy failed',
} as const

function CopyPromptButton({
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

function SheetHandle({
  onClose,
  onDragStart,
}: Readonly<{
  onClose: () => void
  onDragStart: (event: React.PointerEvent) => void
}>): React.JSX.Element {
  return (
    <button
      type='button'
      aria-label='Close'
      onClick={onClose}
      onPointerDown={onDragStart}
      className='mx-auto grid h-11 w-24 shrink-0 cursor-grab touch-none place-items-center'
    >
      <span className='bg-raised dark:bg-ink-6 h-[5px] w-9 rounded-full shadow-[var(--shadow-button)]' />
    </button>
  )
}

function PromptPanel({
  phone,
  framework,
  code,
  onFrameworkChange,
  onClose,
  onDragStart,
}: Readonly<{
  phone: boolean
  framework: GuideId
  code: GuideCode
  onFrameworkChange: (framework: GuideId) => void
  onClose: () => void
  onDragStart: (event: React.PointerEvent) => void
}>): React.JSX.Element {
  const prompt = getPrompt(framework)
  const tokens = code[`prompt-${framework}`]?.tokens ?? []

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
          Set up with your agent
        </Dialog.Title>
        <Dialog.Description className='text-ink-11 text-sm'>
          Pick your framework, then paste this prompt into your coding agent.
        </Dialog.Description>
      </header>
      <div className='flex min-h-0 flex-1 flex-col gap-3 px-5'>
        <Segmented
          label='Framework'
          options={frameworkOptions}
          value={framework}
          onChange={onFrameworkChange}
        />
        <pre
          data-code=''
          tabIndex={0}
          aria-label='Prompt'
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
          Close
        </Dialog.Close>
        <CopyPromptButton prompt={prompt} />
      </footer>
    </>
  )
}

export function GetStarted({
  initial,
  code,
  className,
}: Readonly<{
  initial: GuideId
  code: GuideCode
  className?: string
}>): React.JSX.Element {
  const [open, setOpen] = useState(false)
  const [framework, setFramework] = useState<GuideId>(initial)
  const phone = useIsPhone()
  const reduced = useReducedMotion() === true
  const dragControls = useDragControls()
  const motionProps = dialogMotion(phone, reduced)
  const draggable = phone && !reduced

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (next) setFramework(initial)
        setOpen(next)
      }}
    >
      <Dialog.Trigger className={clsx('press btn btn-primary', className)}>
        Get started
      </Dialog.Trigger>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className='fixed inset-0 z-40 bg-[var(--backdrop)] backdrop-blur-[2px]'
                initial={{ opacity: 0 }}
                animate={overlayIn}
                exit={overlayOut}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              onOpenAutoFocus={(event) => {
                if (phone) event.preventDefault()
              }}
            >
              <motion.div
                initial={motionProps.initial}
                animate={motionProps.animate}
                exit={motionProps.exit}
                drag={draggable ? 'y' : false}
                dragListener={false}
                dragControls={dragControls}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 1 }}
                onDragEnd={(_event, info) => {
                  if (shouldCloseSheet(info.offset.y, info.velocity.y)) {
                    setOpen(false)
                  }
                }}
                className={clsx(
                  'bg-overlay text-ink-12 fixed z-50 flex flex-col shadow-[var(--shadow-modal)] outline-none',
                  phone
                    ? 'inset-x-0 bottom-0 max-h-[90dvh] rounded-t-[var(--radius-sheet)] pb-[max(12px,env(safe-area-inset-bottom))]'
                    : 'top-1/2 left-1/2 max-h-[min(720px,calc(100dvh-48px))] w-[min(620px,calc(100vw-48px))] rounded-[var(--radius-feature)]',
                )}
              >
                <PromptPanel
                  phone={phone}
                  framework={framework}
                  code={code}
                  onFrameworkChange={setFramework}
                  onClose={() => {
                    setOpen(false)
                  }}
                  onDragStart={(event) => {
                    if (draggable) dragControls.start(event)
                  }}
                />
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  )
}
