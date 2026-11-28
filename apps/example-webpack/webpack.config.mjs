import HtmlWebpackPlugin from 'html-webpack-plugin'

import { getThemeScript } from '@space-man/react-theme-animation/core'

export default {
  entry: './src/main.tsx',
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: {
          loader: 'swc-loader',
          options: {
            jsc: {
              parser: { syntax: 'typescript', tsx: true },
              transform: { react: { runtime: 'automatic' } },
            },
          },
        },
      },
    ],
  },
  devServer: { port: 5187 },
  plugins: [
    new HtmlWebpackPlugin({
      templateContent: `<!doctype html>
<html lang="en">
  <head>
    <script>${getThemeScript()}</script>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Theme animation with webpack</title>
    <style>
      :root {
        color-scheme: light;
        --background: #faf9f6;
        --foreground: #3b3a37;
        --button: #3b3a37;
        --button-text: #faf9f6;
      }

      .dark {
        color-scheme: dark;
        --background: #080706;
        --foreground: #eeeeec;
        --button: #eeeeec;
        --button-text: #080706;
      }

      body {
        margin: 0;
        background: var(--background);
        color: var(--foreground);
        font: 15px/1.6 system-ui, sans-serif;
      }

      .page {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
        max-width: 40rem;
        margin: 0 auto;
        padding: 64px 20px;
      }

      .toggle {
        height: 40px;
        padding: 0 16px;
        border: 0;
        border-radius: 8px;
        background: var(--button);
        color: var(--button-text);
        font: inherit;
      }
    </style>
  </head>
  <body>
    <div id="root"></div>
    
  </body>
</html>
`,
    }),
  ],
}
