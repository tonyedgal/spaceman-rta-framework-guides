import React, { useState } from 'react'

export function CopyButton({
  text,
  label,
}: Readonly<{ text: string; label: string }>): React.JSX.Element {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = (): void => {
    setState('copied')
    navigator.clipboard.writeText(text).then(
      () => {
        window.setTimeout(() => {
          setState('idle')
        }, 1600)
      },
      () => {
        setState('failed')
        window.setTimeout(() => {
          setState('idle')
        }, 2400)
      },
    )
  }

  return (
    <button
      type='button'
      onClick={copy}
      aria-label={state === 'failed' ? 'Copy failed' : label}
      className='relative grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-[var(--code-muted)] transition-[color,background-color,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] select-none before:absolute before:-inset-2 hover:bg-[color-mix(in_srgb,var(--code-foreground)_10%,transparent)] hover:text-[var(--code-foreground)] active:scale-95'
    >
      <span className='sr-only' aria-live='polite'>
        {state === 'copied'
          ? 'Copied'
          : state === 'failed'
            ? 'Copy failed'
            : ''}
      </span>
      <svg
        width='16'
        height='16'
        viewBox='0 0 16 16'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden
      >
        {state === 'copied' ? (
          <path d='m3.25 8.5 3 3 6.5-7' />
        ) : (
          <>
            <rect x='5.25' y='5.25' width='8' height='8' rx='1.75' />
            <path d='M10.75 5.25V4a1.25 1.25 0 0 0-1.25-1.25H4A1.25 1.25 0 0 0 2.75 4v5.5A1.25 1.25 0 0 0 4 10.75h1.25' />
          </>
        )}
      </svg>
    </button>
  )
}
