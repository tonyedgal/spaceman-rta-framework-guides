import React from 'react'

import { useViteTheme } from '@space-man/react-theme-animation'

export function ThemeToggle(): React.JSX.Element {
  const { resolvedTheme, switchTheme, ref } = useViteTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <button
      ref={ref}
      type='button'
      onClick={() => void switchTheme(next)}
      className='press btn btn-primary'
    >
      {`Switch to ${next}`}
    </button>
  )
}
