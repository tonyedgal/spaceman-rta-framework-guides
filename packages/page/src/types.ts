import type { CodeLine } from '@guides/code/types'

import type { Mode } from './content.ts'

export type GuideCode = Readonly<
  Partial<
    Record<
      string,
      { readonly code: string; readonly tokens: readonly CodeLine[] }
    >
  >
>

export interface ThemeState {
  readonly theme: string
  readonly resolvedTheme: 'light' | 'dark'
  readonly ready: boolean
  readonly switchTheme: (theme: Mode, element: Element | null) => void
}
