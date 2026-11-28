import type { Metadata } from 'next'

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
