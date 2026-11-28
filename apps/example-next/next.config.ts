import { fileURLToPath } from 'node:url'

import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // the linked theme package lives outside this repo; drop this when the guides use the published package
  turbopack: { root: fileURLToPath(new URL('../../..', import.meta.url)) },
  output: 'export',
  basePath: '/guides/next',
  trailingSlash: true,
  images: { unoptimized: true },
  transpilePackages: ['@guides/code', '@guides/page'],
}

export default nextConfig
