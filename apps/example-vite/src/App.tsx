import { GuidePage } from '@guides/page/GuidePage'

import { useViteTheme } from '@space-man/react-theme-animation'

import { ThemeToggle } from './components/theme-toggle'
import code from './generated/guide-code.json'

export default function App() {
  const { theme, resolvedTheme, switchTheme } = useViteTheme()

  return (
    <GuidePage
      id='vite'
      code={code}
      toggle={<ThemeToggle />}
      theme={{
        theme,
        resolvedTheme,
        ready: true,
        switchTheme: (next, element) => void switchTheme(next, { element }),
      }}
    />
  )
}
