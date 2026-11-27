import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'

import {
  TanStackStartThemeScript,
  TanStackThemeProvider,
} from '@space-man/react-theme-animation'

import { head } from '../lib/head'

const colorThemes = [
  'default',
  'caffeine',
  'mono',
  'supabase',
  'mocha',
  'perpetuity',
]

export const Route = createRootRoute({ head, shellComponent: RootDocument })

function RootDocument({ children }: { readonly children: ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <TanStackStartThemeScript defaultTheme='system' systemThemeMode='js' />
        <HeadContent />
      </head>
      <body>
        <TanStackThemeProvider
          defaultTheme='system'
          defaultColorTheme='default'
          themes={['light', 'dark', 'system']}
          systemThemeMode='js'
          colorThemes={colorThemes}
        >
          {children}
        </TanStackThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
