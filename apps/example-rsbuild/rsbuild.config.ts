import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'

import { getThemeScript } from '@space-man/react-theme-animation/core'

export default defineConfig({
  plugins: [pluginReact()],
  source: { entry: { index: './src/main.tsx' } },
  server: { port: 5186 },
  html: {
    template: './index.html',
    tags: [
      { tag: 'script', children: getThemeScript(), head: true, append: false },
    ],
  },
})
