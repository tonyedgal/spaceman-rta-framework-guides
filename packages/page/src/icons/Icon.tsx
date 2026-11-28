import React from 'react'

export function Icon({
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
