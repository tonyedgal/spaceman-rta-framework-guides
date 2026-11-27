import { copyFileSync, cpSync, mkdirSync, rmSync } from 'node:fs'

const target = 'deploy/guides/vite'

rmSync('deploy', { recursive: true, force: true })
cpSync('dist', target, { recursive: true })
for (const page of ['hook', 'cards']) {
  mkdirSync(`${target}/${page}`, { recursive: true })
  copyFileSync('dist/index.html', `${target}/${page}/index.html`)
}
copyFileSync('dist/index.html', `${target}/404.html`)
