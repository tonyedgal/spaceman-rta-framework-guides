export const snippets = {
  install: {
    lang: 'bash',
    code: 'npm install @space-man/react-theme-animation motion @radix-ui/react-select',
  },
  usage: {
    lang: 'tsx',
    file: 'src/routes/__root.tsx',
    code: `import {
  TanStackStartThemeScript,
  TanStackThemeProvider,
} from '@space-man/react-theme-animation'

<html lang="en" suppressHydrationWarning>
  <head>
    <TanStackStartThemeScript defaultTheme="system" systemThemeMode="css" />
    <HeadContent />
  </head>
  <body>
    <TanStackThemeProvider
      defaultTheme="system"
      systemThemeMode="css"
      colorThemes={['default', 'blue', 'green', 'purple', 'caffeine', 'mono', 'supabase']}
    >
      {children}
    </TanStackThemeProvider>
    <Scripts />
  </body>
</html>`,
  },
} as const
