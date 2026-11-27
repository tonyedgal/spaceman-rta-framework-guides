export const snippets = {
  install: {
    lang: 'bash',
    code: 'npm install @space-man/react-theme-animation motion @radix-ui/react-select',
  },
  usage: {
    lang: 'tsx',
    file: 'src/components/theme/theme-provider.tsx',
    code: `'use client'

import { ThemeProvider } from '@space-man/react-theme-animation'

export function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      colorThemes={['default', 'blue', 'green', 'purple', 'caffeine', 'mono', 'supabase']}
    >
      {children}
    </ThemeProvider>
  )
}

// anywhere inside the provider
import { ThemeSwitcher, ThemeSelector } from '@space-man/react-theme-animation'

<ThemeSwitcher themes={['light', 'dark', 'system']} />
<ThemeSelector colorThemes={['default', 'blue', 'green']} />`,
  },
} as const
