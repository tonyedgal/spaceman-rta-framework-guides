export const snippets = {
  install: {
    lang: 'bash',
    code: 'npm install @space-man/react-theme-animation motion @radix-ui/react-select',
  },
  usage: {
    lang: 'tsx',
    file: 'src/main.tsx',
    code: `import { ViteThemeProvider } from '@space-man/react-theme-animation'

createRoot(document.getElementById('root')!).render(
  <ViteThemeProvider
    defaultTheme="system"
    colorThemes={['default', 'blue', 'green', 'purple', 'caffeine', 'mono', 'supabase']}
  >
    <App />
  </ViteThemeProvider>,
)

// anywhere inside the provider
import { ThemeSwitcher, ThemeSelector } from '@space-man/react-theme-animation'

<ThemeSwitcher themes={['light', 'dark', 'system']} />
<ThemeSelector colorThemes={['default', 'blue', 'green']} />`,
  },
} as const
