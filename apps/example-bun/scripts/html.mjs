import { readFileSync, writeFileSync } from 'node:fs'

import { getThemeScript } from '@space-man/react-theme-animation/core'

const template = readFileSync('index.template.html', 'utf8')

writeFileSync(
  'index.html',
  template.replace(
    '<!-- theme-script -->',
    `<script>${getThemeScript()}</script>`,
  ),
)
