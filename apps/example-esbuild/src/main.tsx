import React from 'react'
import { createRoot } from 'react-dom/client'

import { ViteThemeProvider } from '@space-man/react-theme-animation'

import { App } from './App'

const root = document.getElementById('root')

if (root === null) throw new Error('Missing #root element')

createRoot(root).render(
  <React.StrictMode>
    <ViteThemeProvider defaultTheme='system'>
      <App />
    </ViteThemeProvider>
  </React.StrictMode>,
)
