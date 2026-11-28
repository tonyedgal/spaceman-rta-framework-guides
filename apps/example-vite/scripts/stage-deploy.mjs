import { copyFileSync, cpSync, rmSync } from 'node:fs'

const target = 'deploy/guides/vite'

rmSync('deploy', { recursive: true, force: true })

cpSync('dist', target, { recursive: true })

copyFileSync('dist/index.html', `${target}/404.html`)
