import React from 'react'

import { useTanStackTheme } from '@space-man/react-theme-animation'

import { ThemeSelector } from './ThemeSelector'
import { ThemeSwitcher } from './ThemeSwitcher'

const colorThemes = [
  'default',
  'blue',
  'green',
  'purple',
  'caffeine',
  'mono',
  'supabase',
]

const install =
  'npm install @space-man/react-theme-animation motion @radix-ui/react-select'

const usage = `// src/routes/__root.tsx
import {
  TanStackStartThemeScript,
  TanStackThemeProvider,
} from '@space-man/react-theme-animation'

<html lang="en" suppressHydrationWarning>
  <head>
    <TanStackStartThemeScript defaultTheme="system" systemThemeMode="css" />
    <HeadContent />
  </head>
  <body>
    <TanStackThemeProvider
      defaultTheme="system"
      systemThemeMode="css"
      colorThemes={['default', 'blue', 'green', 'purple', 'caffeine', 'mono', 'supabase']}
    >
      {children}
    </TanStackThemeProvider>
    <Scripts />
  </body>
</html>`

export function ThemeSection(): React.JSX.Element {
  const { theme, resolvedTheme, colorTheme } = useTanStackTheme()

  return (
    <div className='container mx-auto px-4 py-8'>
      <div className='mx-auto mt-24 max-w-4xl space-y-8 sm:mt-32'>
        <header className='space-y-3'>
          <p className='text-muted-foreground text-xs font-medium tracking-wide uppercase'>
            Spaceman React Theme Animation
          </p>
          <h1 className='text-3xl font-semibold tracking-tight text-balance sm:text-4xl'>
            Theme animation in TanStack Start
          </h1>
          <p className='text-muted-foreground max-w-2xl text-pretty'>
            Switch between light, dark and system with a view transition, and
            swap color themes on top. Every page is prerendered, and a script in
            the document head sets the theme before the page paints.
          </p>
        </header>

        <section
          aria-label='Theme controls'
          className='border-border bg-background flex flex-wrap items-end gap-6 rounded-lg border p-6'
        >
          <div className='grid gap-2'>
            <span className='text-sm font-medium'>Light, dark and system</span>
            <ThemeSwitcher
              themes={['light', 'dark', 'system']}
              currentTheme={theme}
            />
          </div>
          <div className='grid gap-2'>
            <span className='text-sm font-medium'>Light and dark only</span>
            <ThemeSwitcher themes={['light', 'dark']} currentTheme={theme} />
          </div>
          <div className='grid gap-2'>
            <span className='text-sm font-medium'>Color theme</span>
            <ThemeSelector colorThemes={colorThemes} />
          </div>
        </section>

        <section
          aria-label='Current state'
          className='flex flex-wrap gap-3 text-sm'
        >
          {[
            ['theme', theme],
            ['resolved', resolvedTheme],
            ['color', colorTheme],
          ].map(([label, value]) => (
            <span
              key={label}
              className='border-border bg-background flex items-center gap-2 rounded-md border px-3 py-1.5'
            >
              <span className='text-muted-foreground'>{label}</span>
              <span className='font-mono'>{value}</span>
            </span>
          ))}
        </section>

        <section className='space-y-4'>
          <h2 className='text-2xl font-semibold'>Usage</h2>
          <div className='border-border bg-background space-y-4 rounded-lg border p-6 text-sm'>
            <div>
              <h3 className='mb-2 font-semibold'>Install</h3>
              <pre className='bg-muted overflow-x-auto rounded p-3 font-mono text-xs'>
                <code>{install}</code>
              </pre>
            </div>
            <div>
              <h3 className='mb-2 font-semibold'>Provider and controls</h3>
              <pre className='bg-muted overflow-x-auto rounded p-3 font-mono text-xs'>
                <code>{usage}</code>
              </pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ThemeSection
