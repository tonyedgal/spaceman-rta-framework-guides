import React from 'react'

import { site } from './content.ts'
import { GitHubIcon } from './icons/GitHubIcon.tsx'
import { MoonIcon } from './icons/MoonIcon.tsx'
import { SunIcon } from './icons/SunIcon.tsx'
import { text } from './text.ts'
import type { ThemeState } from './types.ts'

export function Header({
  theme,
}: Readonly<{ theme: ThemeState }>): React.JSX.Element {
  const next = theme.resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <header className='flex h-14 items-center justify-between'>
      <a
        href={site.home}
        aria-label={`${site.name} home`}
        className='text-ink-12 flex min-h-11 items-center gap-2 text-sm'
      >
        <img
          src='https://rta.spaceman.sh/spaceman.webp'
          alt=''
          width={24}
          height={24}
          className='bg-ink-12 size-6 rounded-full'
        />
        <span>{text.brand}</span>
        <span className='text-ink-10 max-md:hidden'>{text.brandSuffix}</span>
      </a>
      <div className='flex items-center gap-2'>
        <a
          href={site.github}
          aria-label={text.githubLabel}
          className='press btn btn-secondary size-9 px-0 max-md:size-11'
        >
          <GitHubIcon />
        </a>
        <button
          type='button'
          aria-label={`Switch to ${next} theme`}
          disabled={!theme.ready}
          onClick={(event) => {
            theme.switchTheme(next, event.currentTarget)
          }}
          className='press btn btn-secondary size-9 px-0 max-md:size-11'
        >
          <span className='hidden dark:block'>
            <SunIcon />
          </span>
          <span className='dark:hidden'>
            <MoonIcon />
          </span>
        </button>
      </div>
    </header>
  )
}
