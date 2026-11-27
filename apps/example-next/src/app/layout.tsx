import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import React from 'react'

import NavBar from '@/components/NavBar'

import './globals.css'

import BackgroundPattern from '../components/BackgroundPattern'
import GuideNotes from '../components/GuideNotes'
import { ThemeProvider } from '../components/theme/theme-provider'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const title = 'Next.js theme animation guide · Spaceman React Theme Animation'
const description =
  'Animated dark mode and color themes in a Next.js App Router app, with view transitions and no theme flash. A working guide for @space-man/react-theme-animation.'
const url = 'https://rta.spaceman.sh/guides/next/'

export const metadata: Metadata = {
  metadataBase: new URL('https://rta.spaceman.sh'),
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: 'Spaceman React Theme Animation',
    type: 'website',
  },
  twitter: { card: 'summary', title, description },
}

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode
}): React.JSX.Element {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={`${geistSans.className} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='dark'
          enableSystem
          disableTransitionOnChange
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
        </ThemeProvider>
      </body>
    </html>
  )
}
