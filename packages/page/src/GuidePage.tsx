import React from 'react'

import { Code } from './Code.tsx'
import { getGuide, guides, modes, site } from './content.ts'
import type { GuideId, Mode } from './content.ts'
import { GetStarted } from './GetStarted.tsx'
import { Header } from './Header.tsx'
import { ArrowIcon } from './icons/ArrowIcon.tsx'
import { Inline } from './Inline.tsx'
import { Install } from './Install.tsx'
import { Paragraph } from './Paragraph.tsx'
import { Preview } from './Preview.tsx'
import { Section } from './Section.tsx'
import { Segmented } from './Segmented.tsx'
import { text } from './text.ts'
import type { GuideCode, ThemeState } from './types.ts'

export type { GuideCode, ThemeState } from './types.ts'

const modeOptions = modes.map((mode) => ({
  value: mode.value,
  label: mode.label,
}))

export function GuidePage({
  id,
  code,
  theme,
  toggle,
}: Readonly<{
  id: GuideId
  code: GuideCode
  theme: ThemeState
  toggle: React.ReactNode
}>): React.JSX.Element {
  const guide = getGuide(id)
  const others = guides.filter((item) => item.id !== id)

  const currentMode: Mode =
    (theme.ready
      ? modes.find((mode) => mode.value === theme.theme)?.value
      : undefined) ?? 'system'

  return (
    <div className='mx-auto flex w-full max-w-[640px] flex-col gap-14 px-5 pt-[max(20px,env(safe-area-inset-top))] pb-[max(32px,env(safe-area-inset-bottom))] md:px-6'>
      <Header theme={theme} />

      <section className='flex flex-col gap-5'>
        <h1 className='text-ink-11 text-[32px] leading-10 tracking-[-0.02em] text-balance max-md:text-[28px] max-md:leading-9'>
          {text.heroLead}
          <span className='text-ink-12'>{guide.label}</span>
          {text.period}
        </h1>
        <p className='text-ink-11 max-w-[52ch] text-sm text-pretty'>
          {guide.lead}
        </p>
        <div className='flex gap-2 max-md:flex-col max-md:gap-3'>
          <GetStarted initial={id} code={code} className='max-md:w-full' />
          <a href={site.home} className='press btn btn-secondary max-md:w-full'>
            {text.allFrameworks}
          </a>
        </div>
      </section>

      <Section id='three-modes' title={text.threeModes}>
        <Paragraph
          text={`Every adapter supports light, dark and system. Set the default and the allowed themes on the provider, then switch with \`${guide.hook}()\`.`}
        />
        <Preview title={text.tryModes}>
          <Segmented
            label={text.theme}
            options={modeOptions}
            value={currentMode}
            onChange={(value, element) => {
              theme.switchTheme(value, element)
            }}
          />
          <p className='text-ink-10 text-xs'>
            {theme.ready
              ? `theme: '${theme.theme}', resolvedTheme: '${theme.resolvedTheme}'`
              : text.empty}
          </p>
        </Preview>
        <ul className='flex flex-col gap-3'>
          {modes.map((mode) => (
            <li key={mode.value} className='text-ink-11 flex gap-3 text-sm'>
              <span className='text-ink-12 w-14 shrink-0'>{mode.label}</span>
              <span className='min-w-0 text-pretty'>
                <Inline text={mode.text} />
              </span>
            </li>
          ))}
        </ul>
        <Code code={code} id='modes' caption={guide.modesFile} />
        {guide.modesNote === undefined ? null : (
          <Paragraph text={guide.modesNote} />
        )}
      </Section>

      <Section id='framework-adapter' title={text.frameworkAdapter}>
        <Paragraph text={guide.adapterIntro} />
        {guide.adapter.map((ref) => (
          <Code key={ref.id} code={code} id={ref.id} caption={ref.file} />
        ))}
        <h3 className='text-ink-12 mt-4 text-sm'>{text.themeToggle}</h3>
        <Paragraph text={guide.toggleNote} />
        <Code code={code} id={guide.toggle.id} caption={guide.toggle.file} />
        <Preview title={text.togglePreview}>{toggle}</Preview>
        <Paragraph
          text={`This page is the example. Read [its source on GitHub](${guide.source}).`}
        />
      </Section>

      <Install code={code} />

      <section
        aria-labelledby='proceed'
        className='card surface-card flex flex-col gap-4 p-5'
      >
        <div className='flex flex-col gap-1'>
          <h2 id='proceed' className='text-ink-12 text-base'>
            {text.proceed}
          </h2>
          <p className='text-ink-11 text-sm text-pretty'>{text.proceedLead}</p>
        </div>
        <div className='flex flex-wrap gap-2 max-md:flex-col max-md:gap-3'>
          <GetStarted initial={id} code={code} className='max-md:w-full' />
          {others.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className='press btn btn-secondary max-md:w-full'
            >
              {`${item.label} guide`}
              <ArrowIcon className='size-3' />
            </a>
          ))}
        </div>
      </section>

      <footer className='border-line text-ink-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t-[0.5px] pt-6 text-xs'>
        <span>
          {text.madeBy}
          <a
            href={site.author.url}
            className='text-ink-12 underline-offset-4 hover:underline'
          >
            {site.author.name}
          </a>
        </span>
        <nav aria-label={text.links} className='flex gap-4'>
          <a href={site.github} className='hover:text-ink-12'>
            {text.github}
          </a>
          <a href={site.npm} className='hover:text-ink-12'>
            {text.npm}
          </a>
          <a href={site.llms} className='hover:text-ink-12'>
            {text.llms}
          </a>
        </nav>
      </footer>
    </div>
  )
}
