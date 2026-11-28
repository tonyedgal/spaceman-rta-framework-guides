'use client'

import React from 'react'
import type { ReactNode } from 'react'

import { ThemeProvider } from '@space-man/react-theme-animation'

export function Providers({
  children,
}: Readonly<{ children: ReactNode }>): React.JSX.Element {
  return (
    <ThemeProvider
      defaultTheme='system'
      themes={['light', 'dark', 'system']}
      defaultColorTheme='default'
      colorThemes={[
        'default',
        'caffeine',
        'mono',
        'supabase',
        'mocha',
        'perpetuity',
      ]}
    >
      {children}
    </ThemeProvider>
  )
}
