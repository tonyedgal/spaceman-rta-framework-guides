import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

import { codeToTokens } from 'shiki'

import { codeThemes } from './themes.ts'
import type { CodeLine } from './types.ts'

export type CodeLang = 'tsx' | 'bash' | 'css' | 'html' | 'md'

export async function highlight(
  code: string,
  lang: CodeLang,
): Promise<CodeLine[]> {
  const result = await codeToTokens(code, {
    lang,
    themes: codeThemes,
    defaultColor: false,
  })

  return result.tokens.map((line, lineIndex) => ({
    k: `l${lineIndex}`,
    t: line.map((token, tokenIndex) => ({
      k: `l${lineIndex}t${tokenIndex}`,
      c: token.content,
      s: Object.fromEntries(
        Object.entries(token.htmlStyle ?? {}).filter(([key]) =>
          key.startsWith('--shiki-'),
        ),
      ),
    })),
  }))
}

export async function writeTokens(
  file: string,
  snippets: Readonly<Record<string, { code: string; lang: CodeLang }>>,
): Promise<void> {
  const entries = await Promise.all(
    Object.entries(snippets).map(
      async ([name, { code, lang }]) =>
        [name, await highlight(code, lang)] as const,
    ),
  )

  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(
    file,
    `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`,
  )
}
