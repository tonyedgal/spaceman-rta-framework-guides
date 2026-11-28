import React from 'react'

import { Icon } from './Icon.tsx'

export function ArrowIcon({
  className,
}: Readonly<{ className?: string }>): React.JSX.Element {
  return (
    <Icon className={className}>
      <path d='M3.25 8h9.5M8.75 4l4 4-4 4' />
    </Icon>
  )
}
