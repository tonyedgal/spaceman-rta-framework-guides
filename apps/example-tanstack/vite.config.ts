import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/guides/tanstack/',
  resolve: {
    tsconfigPaths: true,
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      router: { basepath: '/guides/tanstack' },
      prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: true },
      pages: [{ path: '/' }, { path: '/hook' }, { path: '/cards' }],
    }),
    viteReact(),
  ],
})
