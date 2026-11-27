import { CodeBlock } from '@guides/code/CodeBlock'
import React, { useState } from 'react'

import {
  getGuide,
  guides,
  installCommand,
  managers,
  modes,
  site,
} from './content.ts'
import type { GuideId, Manager, Mode } from './content.ts'
import { GetStarted } from './GetStarted.tsx'
import type { GuideCode } from './GetStarted.tsx'
import { ArrowIcon, GitHubIcon, MoonIcon, SunIcon } from './icons.tsx'
import { Inline } from './Inline.tsx'
import { Segmented } from './Segmented.tsx'

export type { GuideCode } from './GetStarted.tsx'

export interface ThemeState {
  readonly theme: string
  readonly resolvedTheme: 'light' | 'dark'
  readonly ready: boolean
  readonly switchTheme: (theme: Mode, element: Element | null) => void
}

const modeOptions = modes.map((mode) => ({
  value: mode.value,
  label: mode.label,
}))

const managerOptions = managers.map((value) => ({ value, label: value }))

function Header({ theme }: Readonly<{ theme: ThemeState }>): React.JSX.Element {
  const next = theme.resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <header className='flex h-14 items-center justify-between'>
      <a
        href={site.home}
        aria-label={`${site.name} home`}
        className='text-ink-12 flex min-h-11 items-center gap-2 text-sm'
      >
        <img
          src='https://rta.spaceman.sh/spaceman.webp'
          alt=''
          width={24}
          height={24}
          className='bg-ink-12 size-6 rounded-full'
        />
        <span>spaceman</span>
        <span className='text-ink-10 max-md:hidden'>
          / react theme animation
        </span>
      </a>
      <div className='flex items-center gap-2'>
        <a
          href={site.github}
          aria-label='GitHub repository'
          className='press btn btn-secondary size-9 px-0 max-md:size-11'
        >
          <GitHubIcon />
        </a>
        <button
          type='button'
          aria-label={`Switch to ${next} theme`}
          disabled={!theme.ready}
          onClick={(event) => {
            theme.switchTheme(next, event.currentTarget)
          }}
          className='press btn btn-secondary size-9 px-0 max-md:size-11'
        >
          <span className='hidden dark:block'>
            <SunIcon />
          </span>
          <span className='dark:hidden'>
            <MoonIcon />
          </span>
        </button>
      </div>
    </header>
  )
}

function Code({
  code,
  id,
  caption,
}: Readonly<{
  code: GuideCode
  id: string
  caption?: string
}>): React.JSX.Element | null {
  const entry = code[id]

  if (entry === undefined) return null

  return (
    <CodeBlock
      tokens={entry.tokens}
      code={entry.code}
      caption={caption}
      lineNumbers={entry.tokens.length > 1}
      className='rounded-[var(--radius-container)]'
    />
  )
}

function Preview({
  title,
  children,
}: Readonly<{ title: string; children: React.ReactNode }>): React.JSX.Element {
  return (
    <div className='card surface-card flex flex-col gap-1.5 rounded-[14px] p-[5px]'>
      <div className='bg-ground flex min-h-36 flex-col items-center justify-center gap-3 rounded-t-[9px] rounded-b-[3px] px-4 py-8 shadow-[inset_0_0_0_0.5px_var(--line)]'>
        {children}
      </div>
      <div className='bg-ink-2 dark:bg-ink-3 flex h-10 items-center rounded-t-[3px] rounded-b-[9px] px-3 shadow-[inset_0_0_0_0.5px_var(--line)]'>
        <p className='text-ink-12 truncate text-sm'>{title}</p>
      </div>
    </div>
  )
}

function Section({
  id,
  title,
  children,
}: Readonly<{
  id: string
  title: string
  children: React.ReactNode
}>): React.JSX.Element {
  return (
    <section aria-labelledby={id} className='flex flex-col gap-4'>
      <h2 id={id} className='text-ink-12 text-xl leading-7'>
        {title}
      </h2>
      {children}
    </section>
  )
}

function Paragraph({ text }: Readonly<{ text: string }>): React.JSX.Element {
  return (
    <p className='text-ink-11 text-sm text-pretty'>
      <Inline text={text} />
    </p>
  )
}

function Install({ code }: Readonly<{ code: GuideCode }>): React.JSX.Element {
  const [manager, setManager] = useState<Manager>('npm')
  const entry = code[`install-${manager}`]

  return (
    <Section id='install' title='Install'>
      <Paragraph text='Install the package with its peer dependencies. Version 3 needs React 18 or newer, Motion 12 or newer and Radix Select 2 or newer.' />
      <Segmented
        label='Package manager'
        options={managerOptions}
        value={manager}
        onChange={setManager}
      />
      {entry === undefined ? null : (
        <CodeBlock
          tokens={entry.tokens}
          code={installCommand[manager]}
          copyLabel='Copy install command'
          className='rounded-[var(--radius-container)]'
        />
      )}
    </Section>
  )
}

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
          {'Theme animation for '}
          <span className='text-ink-12'>{guide.label}</span>
          {'.'}
        </h1>
        <p className='text-ink-11 max-w-[52ch] text-sm text-pretty'>
          {guide.lead}
        </p>
        <div className='flex gap-2 max-md:flex-col max-md:gap-3'>
          <GetStarted initial={id} code={code} className='max-md:w-full' />
          <a href={site.home} className='press btn btn-secondary max-md:w-full'>
            All frameworks
          </a>
        </div>
      </section>

      <Section id='three-modes' title='Three modes'>
        <Paragraph
          text={`Every adapter supports light, dark and system. Set the default and the allowed themes on the provider, then switch with \`${guide.hook}()\`.`}
        />
        <Preview title='Try the three modes'>
          <Segmented
            label='Theme'
            options={modeOptions}
            value={currentMode}
            onChange={(value, element) => {
              theme.switchTheme(value, element)
            }}
          />
          <p className='text-ink-10 text-xs'>
            {theme.ready
              ? `theme: '${theme.theme}', resolvedTheme: '${theme.resolvedTheme}'`
              : '–'}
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

      <Section id='framework-adapter' title='Framework adapter'>
        <Paragraph text={guide.adapterIntro} />
        {guide.adapter.map((ref) => (
          <Code key={ref.id} code={code} id={ref.id} caption={ref.file} />
        ))}
        <h3 className='text-ink-12 mt-4 text-sm'>Theme toggle</h3>
        <Paragraph text={guide.toggleNote} />
        <Code code={code} id={guide.toggle.id} caption={guide.toggle.file} />
        <Preview title='The toggle above, running on this page'>
          {toggle}
        </Preview>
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
            Proceed
          </h2>
          <p className='text-ink-11 text-sm text-pretty'>
            Copy the agent prompt to set this up in your project, or read
            another framework guide.
          </p>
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
          {'Made by '}
          <a
            href={site.author.url}
            className='text-ink-12 underline-offset-4 hover:underline'
          >
            {site.author.name}
          </a>
        </span>
        <nav aria-label='Links' className='flex gap-4'>
          <a href={site.github} className='hover:text-ink-12'>
            GitHub
          </a>
          <a href={site.npm} className='hover:text-ink-12'>
            npm
          </a>
          <a href={site.llms} className='hover:text-ink-12'>
            llms.txt
          </a>
        </nav>
      </footer>
    </div>
  )
}
