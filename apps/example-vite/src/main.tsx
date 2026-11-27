import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'

import { ViteThemeProvider } from '@space-man/react-theme-animation'

import App from './App'

import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ViteThemeProvider
      defaultTheme='system'
      defaultColorTheme='default'
      storageKey='theme'
      colorStorageKey='color-theme'
      colorThemes={[
        'default',
        'blue',
        'green',
        'purple',
        'caffeine',
        'mono',
        'supabase',
      ]}
    >
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </ViteThemeProvider>
  </StrictMode>,
)
