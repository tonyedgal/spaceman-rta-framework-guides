import { cpSync, rmSync } from 'node:fs'

rmSync('deploy', { recursive: true, force: true })

cpSync('dist/client', 'deploy/guides/tanstack', { recursive: true })
