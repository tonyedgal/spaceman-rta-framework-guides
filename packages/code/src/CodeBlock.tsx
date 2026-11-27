import { clsx } from 'clsx'
import React, { useState } from 'react'

import type { CodeLine } from './types.ts'

function CopyButton({
  text,
  label,
}: Readonly<{ text: string; label: string }>): React.JSX.Element {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  const copy = (): void => {
    setState('copied')
    navigator.clipboard.writeText(text).then(
      () => {
        window.setTimeout(() => setState('idle'), 1600)
      },
      () => {
        setState('failed')
        window.setTimeout(() => setState('idle'), 2400)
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

export function CodeBlock({
  tokens,
  code,
  caption,
  copyLabel,
  lineNumbers = false,
  wrap = false,
  className,
}: Readonly<{
  tokens: readonly CodeLine[]
  code: string
  caption?: string
  copyLabel?: string
  lineNumbers?: boolean
  wrap?: boolean
  className?: string
}>): React.JSX.Element {
  const label =
    copyLabel ?? (caption === undefined ? 'Copy code' : `Copy ${caption}`)

  const pre = (
    <pre
      className={clsx(
        'm-0 min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto bg-transparent py-3 pl-4 font-mono text-xs leading-6 [&::-webkit-scrollbar]:hidden',
        lineNumbers && '[counter-reset:line]',
      )}
    >
      <code>
        {tokens.map((line) => (
          <span
            key={line.k}
            className={clsx(
              'block min-h-6 pr-4',
              wrap
                ? 'pl-[2ch] -indent-[2ch] break-words whitespace-pre-wrap'
                : 'whitespace-pre',
              lineNumbers &&
                'before:mr-5 before:inline-block before:w-4 before:text-right before:text-[var(--code-muted)] before:opacity-60 before:content-[counter(line)] before:[counter-increment:line]',
            )}
          >
            {line.t.map((token) => (
              <span key={token.k} style={token.s}>
                {token.c}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  )

  if (caption === undefined) {
    return (
      <figure
        data-code=''
        className={clsx('m-0 flex min-w-0 items-start rounded-lg', className)}
      >
        {pre}
        <span className='shrink-0 p-1.5'>
          <CopyButton text={code} label={label} />
        </span>
      </figure>
    )
  }

  return (
    <figure
      data-code=''
      className={clsx('m-0 min-w-0 overflow-hidden rounded-lg', className)}
    >
      <figcaption className='flex h-10 items-center justify-between gap-3 border-b-[0.5px] border-[var(--code-border)] pr-1.5 pl-4 text-xs text-[var(--code-muted)]'>
        <span className='truncate font-mono'>{caption}</span>
        <CopyButton text={code} label={label} />
      </figcaption>
      <div className='flex'>{pre}</div>
    </figure>
  )
}
