import { cpSync, rmSync } from 'node:fs'

rmSync('deploy', { recursive: true, force: true })

cpSync('out', 'deploy/guides/next', { recursive: true })
