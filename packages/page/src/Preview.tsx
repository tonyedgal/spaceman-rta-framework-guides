import React from 'react'

export function Preview({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>): React.JSX.Element {
  return (
    <div className='card surface-card flex flex-col gap-1.5 rounded-[14px] p-[5px]'>
      <div className='bg-ground flex min-h-36 flex-col items-center justify-center gap-3 rounded-t-[9px] rounded-b-[3px] px-4 py-8 shadow-[inset_0_0_0_0.5px_var(--line)]'>
        {children}
      </div>
      <div className='bg-ink-2 dark:bg-ink-3 flex h-10 items-center rounded-t-[3px] rounded-b-[9px] px-3 shadow-[inset_0_0_0_0.5px_var(--line)]'>
        <p className='text-ink-12 truncate text-sm'>{title}</p>
      </div>
    </div>
  )
}
