'use client'

import type { ReactNode } from 'react'

import { ThemeProvider } from '@space-man/react-theme-animation'

export function Providers({ children }: { readonly children: ReactNode }) {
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
