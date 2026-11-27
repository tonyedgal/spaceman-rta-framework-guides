import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/guides/next',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
