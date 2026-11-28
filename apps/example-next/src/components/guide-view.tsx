'use client'

import { GuidePage } from '@guides/page/GuidePage'
import React from 'react'

import { useNextTheme } from '@space-man/react-theme-animation'

import code from '../generated/guide-code.json'
import { ThemeToggle } from './theme-toggle'

export function GuideView(): React.JSX.Element {
  const { theme, resolvedTheme, switchTheme } = useNextTheme()

  return (
    <GuidePage
      id='next'
      code={code}
      toggle={<ThemeToggle />}
      theme={{
        theme,
        resolvedTheme,
        ready: true,
        switchTheme: (next, element) => void switchTheme(next, { element }),
      }}
    />
  )
}
