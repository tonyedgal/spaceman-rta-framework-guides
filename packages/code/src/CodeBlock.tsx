import { clsx } from 'clsx'
import React from 'react'

import { CopyButton } from './CopyButton.tsx'
import type { CodeLine } from './types.ts'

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
