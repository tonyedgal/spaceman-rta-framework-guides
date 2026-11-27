import React from 'react'

const pattern = /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g

export function Inline({
  text,
}: Readonly<{ text: string }>): React.JSX.Element {
  const parts: React.ReactNode[] = []
  let last = 0

  for (const match of text.matchAll(pattern)) {
    const index = match.index

    if (index > last) parts.push(text.slice(last, index))

    const [, code, label, href] = match

    if (code !== undefined) {
      parts.push(
        <code
          key={index}
          className='bg-well text-ink-12 rounded-[4px] px-1 py-px font-mono text-[0.92em] [overflow-wrap:anywhere] shadow-[inset_0_0_0_0.5px_var(--line)]'
        >
          {code}
        </code>,
      )
    } else {
      parts.push(
        <a
          key={index}
          href={href}
          className='text-ink-12 decoration-ink-8 hover:decoration-ink-12 underline underline-offset-4 transition-colors duration-150'
        >
          {label}
        </a>,
      )
    }

    last = index + match[0].length
  }

  if (last < text.length) parts.push(text.slice(last))

  return <>{parts}</>
}
