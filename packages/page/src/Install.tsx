import { CodeBlock } from '@guides/code/CodeBlock'
import React, { useState } from 'react'

import { installCommand, managers } from './content.ts'
import type { Manager } from './content.ts'
import { Paragraph } from './Paragraph.tsx'
import { Section } from './Section.tsx'
import { Segmented } from './Segmented.tsx'
import { text } from './text.ts'
import type { GuideCode } from './types.ts'

const managerOptions = managers.map((value) => ({ value, label: value }))

export function Install({
  code,
}: Readonly<{ code: GuideCode }>): React.JSX.Element {
  const [manager, setManager] = useState<Manager>('npm')
  const entry = code[`install-${manager}`]

  return (
    <Section id='install' title={text.install}>
      <Paragraph text={text.installLead} />
      <Segmented
        label={text.packageManager}
        options={managerOptions}
        value={manager}
        onChange={setManager}
      />
      {entry === undefined ? null : (
        <CodeBlock
          tokens={entry.tokens}
          code={installCommand[manager]}
          copyLabel={text.copyInstall}
          className='rounded-[var(--radius-container)]'
        />
      )}
    </Section>
  )
}
