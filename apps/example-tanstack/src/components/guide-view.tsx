import { GuidePage } from '@guides/page/GuidePage'
import React from 'react'

import { useTanStackTheme } from '@space-man/react-theme-animation'

import code from '../generated/guide-code.json'
import { ThemeToggle } from './theme-toggle'

export function GuideView(): React.JSX.Element {
  const { theme, resolvedTheme, isHydrated, switchTheme } = useTanStackTheme()

  return (
    <GuidePage
      id='tanstack'
      code={code}
      toggle={<ThemeToggle />}
      theme={{
        theme,
        resolvedTheme,
        ready: isHydrated,
        switchTheme: (next, element) => void switchTheme(next, { element }),
      }}
    />
  )
}
