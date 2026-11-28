import React from 'react'

export function Section({
  id,
  title,
  children,
}: Readonly<{
  id: string
  title: string
  children: React.ReactNode
}>): React.JSX.Element {
  return (
    <section aria-labelledby={id} className='flex flex-col gap-4'>
      <h2 id={id} className='text-ink-12 text-xl leading-7'>
        {title}
      </h2>
      {children}
    </section>
  )
}
