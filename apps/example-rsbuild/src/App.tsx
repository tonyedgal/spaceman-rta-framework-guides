import React from 'react'

import { useViteTheme } from '@space-man/react-theme-animation'

import { text } from './text'

export function App(): React.JSX.Element {
  const { resolvedTheme, switchTheme, ref } = useViteTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <main className='page'>
      <h1>{text.title}</h1>
      <p>{text.lead}</p>
      <button
        ref={ref}
        type='button'
        className='toggle'
        onClick={() => void switchTheme(next)}
      >
        {`Switch to ${next}`}
      </button>
    </main>
  )
}
