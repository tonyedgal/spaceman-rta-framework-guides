import { useState } from 'react'

export type CopyState = 'idle' | 'copied' | 'failed'

export function useCopy(): {
  readonly state: CopyState
  readonly copy: (text: string) => void
} {
  const [state, setState] = useState<CopyState>('idle')

  const copy = (text: string): void => {
    setState('copied')
    navigator.clipboard.writeText(text).then(
      () => {
        window.setTimeout(() => {
          setState('idle')
        }, 1600)
      },
      () => {
        setState('failed')
        window.setTimeout(() => {
          setState('idle')
        }, 2400)
      },
    )
  }

  return { state, copy }
}
