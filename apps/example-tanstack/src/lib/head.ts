import type { RootRouteOptions } from '@tanstack/react-router'

import appCss from '../styles.css?url'

const title =
  'TanStack Start theme animation guide · Spaceman React Theme Animation'

const description =
  'Animated dark mode and color themes in a TanStack Start app, with view transitions and no theme flash. A working guide for @space-man/react-theme-animation.'

const url = 'https://rta.spaceman.sh/guides/tanstack/'

export const head = (): ReturnType<NonNullable<RootRouteOptions['head']>> => ({
  meta: [
    { charSet: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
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
})
