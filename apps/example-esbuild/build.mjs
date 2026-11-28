import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

import * as esbuild from 'esbuild'

import { getThemeScript } from '@space-man/react-theme-animation/core'

const serve = process.argv.includes('--serve')

mkdirSync('dist', { recursive: true })

writeFileSync(
  'dist/index.html',
  readFileSync('index.template.html', 'utf8').replace(
    '<!-- theme-script -->',
    `<script>${getThemeScript()}</script>`,
  ),
)

const options = {
  entryPoints: ['src/main.tsx'],
  bundle: true,
  format: 'esm',
  jsx: 'automatic',
  minify: !serve,
  outdir: 'dist',
}

if (serve) {
  const context = await esbuild.context(options)

  await context.serve({ servedir: 'dist', port: 5189 })
} else {
  await esbuild.build(options)
}
