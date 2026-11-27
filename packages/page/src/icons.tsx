import React from 'react'

function Icon({
  children,
  className,
}: Readonly<{
  children: React.ReactNode
  className?: string
}>): React.JSX.Element {
  return (
    <svg
      width='16'
      height='16'
      viewBox='0 0 16 16'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
      aria-hidden
      className={className}
    >
      {children}
    </svg>
  )
}

export function SunIcon(): React.JSX.Element {
  return (
    <Icon>
      <circle cx='8' cy='8' r='2.75' />
      <path d='M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M3.58 12.42l1.06-1.06M11.36 4.64l1.06-1.06' />
    </Icon>
  )
}

export function MoonIcon(): React.JSX.Element {
  return (
    <Icon>
      <path d='M13.25 9.6A5.5 5.5 0 0 1 6.4 2.75a5.5 5.5 0 1 0 6.85 6.85Z' />
    </Icon>
  )
}

export function MonitorIcon(): React.JSX.Element {
  return (
    <Icon>
      <rect x='1.75' y='2.75' width='12.5' height='8.5' rx='1.5' />
      <path d='M5.75 13.75h4.5M8 11.25v2.5' />
    </Icon>
  )
}

export function ChevronIcon({
  className,
}: Readonly<{ className?: string }>): React.JSX.Element {
  return (
    <Icon className={className}>
      <path d='m4.75 6.25 3.25 3.5 3.25-3.5' />
    </Icon>
  )
}

export function ArrowIcon({
  className,
}: Readonly<{ className?: string }>): React.JSX.Element {
  return (
    <Icon className={className}>
      <path d='M3.25 8h9.5M8.75 4l4 4-4 4' />
    </Icon>
  )
}

export function CopyIcon(): React.JSX.Element {
  return (
    <Icon>
      <rect x='5.25' y='5.25' width='8' height='8' rx='1.75' />
      <path d='M10.75 5.25V4a1.25 1.25 0 0 0-1.25-1.25H4A1.25 1.25 0 0 0 2.75 4v5.5A1.25 1.25 0 0 0 4 10.75h1.25' />
    </Icon>
  )
}

export function CheckIcon(): React.JSX.Element {
  return (
    <Icon>
      <path d='m3.25 8.5 3 3 6.5-7' />
    </Icon>
  )
}

export function GitHubIcon(): React.JSX.Element {
  return (
    <svg
      width='16'
      height='16'
      viewBox='0 0 16 16'
      fill='currentColor'
      aria-hidden
    >
      <path d='M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z' />
    </svg>
  )
}
