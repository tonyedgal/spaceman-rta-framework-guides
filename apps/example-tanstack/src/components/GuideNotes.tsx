import React from 'react'

const repo =
  'https://github.com/tonyedgal/spaceman-rta-framework-guides/blob/main/apps/example-tanstack'

const files = [
  {
    path: 'src/routes/__root.tsx',
    role: 'Renders TanStackStartThemeScript in the head, so the theme class is on <html> before the page paints, and wraps the app in TanStackThemeProvider.',
  },
  {
    path: 'vite.config.ts',
    role: 'Turns on prerendering. Every route is written to static HTML at build time, so the guide needs no server.',
  },
  {
    path: 'src/components/theme/ThemeToggle.tsx',
    role: 'A toggle built on useThemeAnimation. The ref marks the button as the origin of the circle reveal.',
  },
  {
    path: 'src/styles.css',
    role: 'Light, .dark and .theme-* variables. With systemThemeMode="css", a .system class follows the OS setting through a media query.',
  },
]

export default function GuideNotes(): React.JSX.Element {
  return (
    <section
      aria-labelledby='guide-notes'
      className='container mx-auto px-4 pb-24'
    >
      <div className='border-border bg-background mx-auto max-w-4xl rounded-lg border p-6'>
        <p className='text-muted-foreground text-xs font-medium tracking-wide uppercase'>
          TanStack Start guide
        </p>
        <h2 id='guide-notes' className='mt-2 text-2xl font-semibold'>
          How this is wired
        </h2>
        <ol className='mt-6 space-y-4'>
          {files.map((file) => (
            <li key={file.path} className='grid gap-1'>
              <a
                href={`${repo}/${file.path}`}
                className='font-mono text-sm break-all underline-offset-4 hover:underline'
              >
                {file.path}
              </a>
              <span className='text-muted-foreground text-sm text-pretty'>
                {file.role}
              </span>
            </li>
          ))}
        </ol>
        <div className='mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm'>
          <a
            href='https://rta.spaceman.sh'
            className='font-medium underline underline-offset-4'
          >
            Back to Spaceman React Theme Animation
          </a>
          <a
            href={repo}
            className='text-muted-foreground underline-offset-4 hover:underline'
          >
            Source on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
