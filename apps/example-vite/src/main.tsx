import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { ViteThemeProvider } from '@space-man/react-theme-animation'

import App from './App'

import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ViteThemeProvider
      defaultTheme='system'
      themes={['light', 'dark', 'system']}
      defaultColorTheme='default'
      storageKey='theme'
      colorStorageKey='color-theme'
      colorThemes={[
        'default',
        'caffeine',
        'mono',
        'supabase',
        'mocha',
        'perpetuity',
      ]}
    >
      <App />
    </ViteThemeProvider>
  </StrictMode>,
)
