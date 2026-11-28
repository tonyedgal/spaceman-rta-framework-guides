import React from 'react'
import type { ReactNode } from 'react'

import { Providers } from './providers'

import './globals.css'

export { metadata } from './metadata'

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>): React.JSX.Element {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
