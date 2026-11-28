import React from 'react'

import { useTanStackTheme } from '@space-man/react-theme-animation'

export function ThemeToggle(): React.JSX.Element {
  const { resolvedTheme, switchTheme, ref, isHydrated } = useTanStackTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <button
      ref={ref}
      type='button'
      disabled={!isHydrated}
      onClick={() => void switchTheme(next)}
      className='press btn btn-primary'
    >
      {`Switch to ${next}`}
    </button>
  )
}
