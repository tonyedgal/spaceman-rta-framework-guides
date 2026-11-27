import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import React from 'react'

import {
  TanStackStartThemeScript,
  TanStackThemeProvider,
  ThemeAnimationType,
} from '@space-man/react-theme-animation'

import BackgroundPattern from '../components/BackgroundPattern'
import GuideNotes from '../components/GuideNotes'
import NavBar from '../components/NavBar'

import appCss from '../styles.css?url'

const title =
  'TanStack Start theme animation guide · Spaceman React Theme Animation'
const description =
  'Animated dark mode and color themes in a TanStack Start app, with view transitions and no theme flash. A working guide for @space-man/react-theme-animation.'
const url = 'https://rta.spaceman.sh/guides/tanstack/'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Spaceman React Theme Animation' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'canonical', href: url },
      { rel: 'icon', href: '/guides/tanstack/favicon.ico' },
    ],
  }),

  shellComponent: RootDocument,
})

export function RootDocument({
  children,
}: {
  readonly children: React.ReactNode
}): React.JSX.Element {
  return (
    <html lang='en' suppressHydrationWarning>
      <head>
        <TanStackStartThemeScript defaultTheme='system' systemThemeMode='css' />
        <HeadContent />
      </head>
      <body className='antialiased'>
        <TanStackThemeProvider
          themes={['light', 'dark', 'system']}
          colorThemes={[
            'default',
            'blue',
            'green',
            'purple',
            'caffeine',
            'mono',
            'supabase',
          ]}
          defaultTheme='system'
          defaultColorTheme='default'
          animationType={ThemeAnimationType.CIRCLE}
          duration={400}
          systemThemeMode='css'
        >
          <NavBar />
          <main className='relative min-h-screen w-full'>
            <div className='relative grid min-h-screen grid-cols-[1rem_minmax(0,1fr)_1rem] sm:grid-cols-[2.5rem_minmax(0,1fr)_2.5rem]'>
              <div className='relative col-start-2 h-full w-full'>
                <BackgroundPattern />
                <div className='w-full gap-6'>{children}</div>
                <GuideNotes />
              </div>

              <div className='border-border relative -right-px col-start-1 row-span-full row-start-1 border-x bg-[image:repeating-linear-gradient(315deg,var(--border)_0,var(--border)_1px,transparent_0,transparent_50%)] bg-[size:10px_10px]' />
              <div className='border-border relative -left-px col-start-3 row-span-full row-start-1 border-x bg-[image:repeating-linear-gradient(315deg,var(--border)_0,var(--border)_1px,transparent_0,transparent_50%)] bg-[size:10px_10px]' />
            </div>
          </main>
        </TanStackThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
