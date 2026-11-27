import { createFileRoute } from '@tanstack/react-router'
import React, { useState } from 'react'

import { type SlideDirection } from '@space-man/react-theme-animation'

import { BlurThemeToggle } from '../components/theme/BlurThemeToggle'
import { SlideThemeToggle } from '../components/theme/SlideThemeToggle'
import { ThemeToggle } from '../components/theme/ThemeToggle'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select'

const copy = {
  heading: 'Use the hook directly',
  intro:
    'Each button below calls useThemeAnimation on its own, with a different reveal: a circle, a blurred circle and a directional slide. Pick a slide direction, then toggle.',
  circleTheme: 'Circle Theme:',
  blurCircleTheme: 'Blur Circle Theme:',
  slideTheme: 'Slide Theme:',
  slideDirection: 'Slide direction:',
  left: 'Left',
  right: 'Right',
  top: 'Top',
  bottom: 'Bottom',
  topLeft: 'Top Left',
  topRight: 'Top Right',
  bottomLeft: 'Bottom Left',
  bottomRight: 'Bottom Right',
}

export const Route = createFileRoute('/hook')({ component: HookPage })

export function HookPage(): React.JSX.Element {
  const [slideDirection, setSlideDirection] = useState<SlideDirection>('left')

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
        <section className='border-border bg-background flex flex-wrap items-center gap-6 rounded-lg border p-6'>
          <div className='flex items-center justify-center gap-2'>
            <span className='text-sm font-medium'>{copy.circleTheme}</span>
            <ThemeToggle />
          </div>
          <div className='flex items-center justify-center gap-2'>
            <span className='text-sm font-medium'>{copy.blurCircleTheme}</span>
            <BlurThemeToggle />
          </div>
          <div className='flex items-center justify-center gap-2'>
            <span className='text-sm font-medium'>{copy.slideTheme}</span>
            <SlideThemeToggle slideDirection={slideDirection} />
          </div>
          <div className='bg-background flex items-center gap-2 rounded-md p-2'>
            <span className='text-sm font-medium'>{copy.slideDirection}</span>
            <Select
              value={slideDirection}
              onValueChange={(v) => {
                if (
                  v === 'left' ||
                  v === 'right' ||
                  v === 'top' ||
                  v === 'bottom' ||
                  v === 'top-left' ||
                  v === 'top-right' ||
                  v === 'bottom-left' ||
                  v === 'bottom-right'
                )
                  setSlideDirection(v)
              }}
            >
              <SelectTrigger size='sm' className='w-36'>
                <SelectValue>{slideDirection}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='left'>{copy.left}</SelectItem>
                <SelectItem value='right'>{copy.right}</SelectItem>
                <SelectItem value='top'>{copy.top}</SelectItem>
                <SelectItem value='bottom'>{copy.bottom}</SelectItem>
                <SelectItem value='top-left'>{copy.topLeft}</SelectItem>
                <SelectItem value='top-right'>{copy.topRight}</SelectItem>
                <SelectItem value='bottom-left'>{copy.bottomLeft}</SelectItem>
                <SelectItem value='bottom-right'>{copy.bottomRight}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </section>
      </div>
    </main>
  )
}
