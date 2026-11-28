import React from 'react'

import { Icon } from './Icon.tsx'

export function SunIcon(): React.JSX.Element {
  return (
    <Icon>
      <circle cx='8' cy='8' r='2.75' />
      <path d='M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M3.58 12.42l1.06-1.06M11.36 4.64l1.06-1.06' />
    </Icon>
  )
}
