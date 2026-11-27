import { defineConfig } from '@ionify/ionify'

export default defineConfig({
  entry: '/src/main.tsx',
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  optimizeDeps: {
    sharedChunks: 'auto',
    vendorPacks: 'auto',
    packSlimming: 'auto',
  },
})
