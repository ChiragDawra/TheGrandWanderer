import type { Config } from 'tailwindcss'
import { tailwindColors, typeScale, space } from './lib/tokens'

/*
  Colours, type scale and spacing all come from lib/tokens.ts — the
  single source. Nothing here defines a value of its own.
*/
const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './features/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: tailwindColors(),
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:    ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)',    'monospace'],
      },
      fontSize: Object.fromEntries(
        Object.keys(typeScale).map((k) => [k, `var(--t-${k})`]),
      ),
      spacing: Object.fromEntries(
        Object.keys(space).map((k) => [k, `var(--s-${k})`]),
      ),
      keyframes: {
        'pulse-slow': {
          '0%,100%': { opacity: '0.6' },
          '50%':     { opacity: '1' },
        },
      },
      animation: {
        'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
export default config
