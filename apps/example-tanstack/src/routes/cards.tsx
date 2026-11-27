import { createFileRoute } from '@tanstack/react-router'
import React from 'react'

import { useThemeAnimation } from '@space-man/react-theme-animation'

import { Button } from '../components/ui/button'
import { cn } from '../lib/utils'

const copy = {
  heading: 'Color themes from any button',
  intro:
    'createColorThemeToggle returns a click handler that swaps the palette with the same view transition. The reveal starts from the button you press.',
  supabase: 'Supabase',
  mono: 'Mono',
}

export const Route = createFileRoute('/cards')({ component: CardsPage })

export function CardsPage(): React.JSX.Element {
  const { createColorThemeToggle, isColorThemeActive } = useThemeAnimation({
    colorThemes: ['default', 'supabase', 'mono', 'caffeine'],
  })

  return (
    <main className='container mx-auto px-4 py-8'>
      <div className='mx-auto mt-24 max-w-4xl space-y-8 sm:mt-32'>
        <header className='space-y-3'>
          <h1 className='text-3xl font-semibold tracking-tight text-balance sm:text-4xl'>
            {copy.heading}
          </h1>
          <p className='text-muted-foreground max-w-2xl text-pretty'>
            {copy.intro}
          </p>
        </header>
        <div className='border-border bg-background grid grid-cols-1 gap-6 rounded-lg border p-6 sm:grid-cols-2'>
          <Button
            onClick={(event) => {
              void createColorThemeToggle('supabase')(event).catch(
                console.error,
              )
            }}
            variant='default'
            className={cn(
              'bg-primary text-primary-foreground',
              `${isColorThemeActive('supabase') ? 'ring-2 ring-blue-500 ring-offset-2' : ''} `,
            )}
          >
            {copy.supabase}
          </Button>
          <Button
            onClick={(event) => {
              void createColorThemeToggle('mono')(event).catch(console.error)
            }}
            variant='secondary'
            className={cn(
              'bg-secondary text-secondary-foreground',
              `${isColorThemeActive('mono') ? 'ring-2 ring-blue-500 ring-offset-2' : ''} `,
            )}
          >
            {copy.mono}
          </Button>
        </div>
      </div>
    </main>
  )
}
