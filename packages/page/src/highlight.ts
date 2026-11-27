import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'

import { highlight } from '@guides/code/highlight'

import { getGuide, guides, installCommand, managers } from './content.ts'
import type { GuideId } from './content.ts'
import { getPrompt } from './prompts.ts'

export interface SourceFile {
  readonly path: string
  readonly pick?: (source: string) => string
}

export async function writeGuideTokens(
  id: GuideId,
  sources: Readonly<Record<string, SourceFile>>,
  out: string,
): Promise<void> {
  const guide = getGuide(id)

  const read = (key: string): string => {
    const source = sources[key]

    if (source === undefined) throw new Error(`no source for "${key}"`)

    const text = readFileSync(source.path, 'utf8')

    return (source.pick ? source.pick(text) : text).trimEnd()
  }

  const jobs: [string, string, 'tsx' | 'bash' | 'html' | 'md'][] = [
    ['modes', guide.modesCode, 'tsx'],
    ...guide.adapter.map((ref): [string, string, 'tsx' | 'html'] => [
      ref.id,
      read(ref.id),
      ref.lang === 'html' ? 'html' : 'tsx',
    ]),
    [guide.toggle.id, read(guide.toggle.id), 'tsx'],
    ...managers.map((manager): [string, string, 'bash'] => [
      `install-${manager}`,
      installCommand[manager],
      'bash',
    ]),
    ...guides.map((item): [string, string, 'md'] => [
      `prompt-${item.id}`,
      getPrompt(item.id),
      'md',
    ]),
  ]

  const entries = await Promise.all(
    jobs.map(async ([key, code, lang]) => [
      key,
      { code, tokens: await highlight(code, lang) },
    ]),
  )

  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(
    out,
    `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`,
  )
}
