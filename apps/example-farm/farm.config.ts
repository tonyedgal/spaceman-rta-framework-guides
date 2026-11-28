import { defineConfig } from '@farmfe/core'

import { themeScript } from '@space-man/react-theme-animation/vite'

export default defineConfig({
  compilation: { input: { index: './index.html' }, output: { path: 'dist' } },
  server: { port: 5191 },
  plugins: ['@farmfe/plugin-react'],
  vitePlugins: [themeScript()],
})
