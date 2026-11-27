'use client'

import { useTheme } from '@space-man/react-theme-animation'

export function ThemeToggle() {
  const { resolvedTheme, switchTheme, ref } = useTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <button
      ref={ref}
      type='button'
      onClick={() => void switchTheme(next)}
      className='press btn btn-primary'
    >
      Switch to {next}
    </button>
  )
}
