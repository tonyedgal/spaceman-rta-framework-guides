import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { themeScript } from '@space-man/react-theme-animation/vite'

export default defineConfig({
  base: '/guides/vite/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    themeScript({
      storageKey: 'theme',
      colorStorageKey: 'color-theme',
      colorThemes: [
        'default',
        'caffeine',
        'mono',
        'supabase',
        'mocha',
        'perpetuity',
      ],
    }),
  ],
})
