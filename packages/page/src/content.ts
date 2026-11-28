export type GuideId = 'next' | 'vite' | 'tanstack'

export type CodeLang = 'tsx' | 'bash' | 'css' | 'html' | 'md'

export interface CodeRef {
  readonly id: string
  readonly file: string
  readonly lang: CodeLang
}

export interface Guide {
  readonly id: GuideId
  readonly label: string
  readonly path: string
  readonly hook: string
  readonly lead: string
  readonly modesFile: string
  readonly modesCode: string
  readonly modesNote?: string
  readonly adapterIntro: string
  readonly adapter: readonly CodeRef[]
  readonly toggle: CodeRef
  readonly toggleNote: string
  readonly source: string
}

export const site = {
  name: 'Spaceman React Theme Animation',
  home: 'https://rta.spaceman.sh/',
  github: 'https://github.com/tonyedgal/spaceman-react-theme-animation',
  guidesRepo: 'https://github.com/tonyedgal/spaceman-rta-framework-guides',
  npm: 'https://www.npmjs.com/package/@space-man/react-theme-animation',
  llms: 'https://rta.spaceman.sh/llms.txt',
  packageName: '@space-man/react-theme-animation',
  author: { name: 'Tony Edgal', url: 'https://x.com/TonyEdgal' },
} as const

export const managers = ['npm', 'pnpm', 'yarn', 'bun'] as const

export type Manager = (typeof managers)[number]

export const installCommand: Readonly<Record<Manager, string>> = {
  npm: `npm i ${site.packageName} motion @radix-ui/react-select`,
  pnpm: `pnpm add ${site.packageName} motion @radix-ui/react-select`,
  yarn: `yarn add ${site.packageName} motion @radix-ui/react-select`,
  bun: `bun add ${site.packageName} motion @radix-ui/react-select`,
}

export const modes = [
  {
    value: 'light',
    label: 'Light',
    text: "`switchTheme('light')` saves `light` and takes the `dark` class off `<html>`.",
  },
  {
    value: 'dark',
    label: 'Dark',
    text: "`switchTheme('dark')` saves `dark` and adds the `dark` class to `<html>`.",
  },
  {
    value: 'system',
    label: 'System',
    text: "`switchTheme('system')` saves `system` and follows the operating system appearance, and it updates when that setting changes. `resolvedTheme` is the appearance on screen.",
  },
] as const

export type Mode = (typeof modes)[number]['value']

const modesCode = (provider: string, hook: string, children: string): string =>
  `<${provider}
  defaultTheme='system'
  themes={['light', 'dark', 'system']}
>
  ${children}
</${provider}>

const { theme, resolvedTheme, switchTheme } = ${hook}()

switchTheme('light', { element: event.currentTarget })
switchTheme('dark', { element: event.currentTarget })
switchTheme('system', { element: event.currentTarget })`

const nextGuide: Guide = {
  id: 'next',
  label: 'Next.js',
  path: '/guides/next/',
  hook: 'useTheme',
  lead: 'Animated light, dark and system themes for the Next.js App Router, with no flash on load.',
  modesFile: 'ThemeProvider and useTheme()',
  modesCode: modesCode('ThemeProvider', 'useTheme', '{children}'),
  adapterIntro:
    'The Next.js adapter is `ThemeProvider`, also exported as `NextThemeProvider`. It runs in a client component and renders a script that applies the saved theme before hydration. The layout stays a Server Component.',
  adapter: [
    { id: 'provider', file: 'app/providers.tsx', lang: 'tsx' },
    { id: 'root', file: 'app/layout.tsx', lang: 'tsx' },
  ],
  toggle: { id: 'toggle', file: 'components/theme-toggle.tsx', lang: 'tsx' },
  toggleNote:
    'Read the theme with `useTheme()`. Put `ref` on the button so the reveal starts from it.',
  source: `${site.guidesRepo}/tree/main/apps/example-next`,
}

const viteGuide: Guide = {
  id: 'vite',
  label: 'Vite',
  path: '/guides/vite/',
  hook: 'useViteTheme',
  lead: 'Animated light, dark and system themes for a React app built with Vite, with no flash on load.',
  modesFile: 'ViteThemeProvider and useViteTheme()',
  modesCode: modesCode('ViteThemeProvider', 'useViteTheme', '<App />'),
  modesNote:
    'Before React runs, `themeScript()` does the same check for `system` with `matchMedia`, so the first paint already has the right theme.',
  adapterIntro:
    'The Vite adapter is `ViteThemeProvider`, wrapped around the app in `src/main.tsx`. A client-only app paints before React runs, so the `themeScript()` plugin in `vite.config.ts` puts a script at the start of `<head>` that applies the saved theme first. Pass the plugin the same storage keys and color themes as the provider.',
  adapter: [
    { id: 'provider', file: 'src/main.tsx', lang: 'tsx' },
    { id: 'root', file: 'vite.config.ts', lang: 'tsx' },
  ],
  toggle: {
    id: 'toggle',
    file: 'src/components/theme-toggle.tsx',
    lang: 'tsx',
  },
  toggleNote:
    'Read the theme with `useViteTheme()`. Put `ref` on the button so the reveal starts from it.',
  source: `${site.guidesRepo}/tree/main/apps/example-vite`,
}

const tanstackGuide: Guide = {
  id: 'tanstack',
  label: 'TanStack Start',
  path: '/guides/tanstack/',
  hook: 'useTanStackTheme',
  lead: 'Animated light, dark and system themes for TanStack Start, applied before hydration.',
  modesFile: 'TanStackThemeProvider and useTanStackTheme()',
  modesCode: modesCode(
    'TanStackThemeProvider',
    'useTanStackTheme',
    '{children}',
  ),
  modesNote:
    "`systemThemeMode` decides how `system` is written. With `'js'`, the `dark` class is set when the system appearance is dark, so dark tokens on `.dark` are enough. With `'css'`, the `system` class is set and your CSS mirrors the dark tokens on `.system` inside `@media (prefers-color-scheme: dark)`. The script defaults to `'js'` and the provider to `'css'`, so pass the same value to both.",
  adapterIntro:
    'The TanStack Start adapter has two parts. `TanStackStartThemeScript` goes first in the root `<head>` and applies the saved theme before hydration. `TanStackThemeProvider` wraps the content and gives you the hook.',
  adapter: [{ id: 'root', file: 'src/routes/__root.tsx', lang: 'tsx' }],
  toggle: {
    id: 'toggle',
    file: 'src/components/theme-toggle.tsx',
    lang: 'tsx',
  },
  toggleNote:
    'Read the theme with `useTanStackTheme()`. Put `ref` on the button, and disable it until `isHydrated` is true.',
  source: `${site.guidesRepo}/tree/main/apps/example-tanstack`,
}

export const guides: readonly Guide[] = [nextGuide, viteGuide, tanstackGuide]

export function getGuide(id: GuideId): Guide {
  const guide = guides.find((item) => item.id === id)

  if (guide === undefined) throw new Error(`unknown guide: ${id}`)

  return guide
}
