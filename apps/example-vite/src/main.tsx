import React from 'react'
import { createRoot } from 'react-dom/client'

import { ViteThemeProvider } from '@space-man/react-theme-animation'

import App from './App'

import './styles.css'

const root = document.getElementById('root')

if (root === null) throw new Error('Missing #root element')

createRoot(root).render(
  <React.StrictMode>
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
  </React.StrictMode>,
)
