import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream:   '#F7EDD8',
        parch:   '#EFE0C0',
        amber:   '#E8611A',
        gold:    '#C49A1C',
        navy:    '#1A2744',
        ink:     '#141008',
        sage:    '#5C7A6A',
        neon:    '#F5E642',
        blush:   '#E8B89A',
        rust:    '#A8390D',
        void:    '#0C1220',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:    ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-mono)',    'monospace'],
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'grain': {
          '0%,100%': { transform: 'translate(0,0)' },
          '20%': { transform: 'translate(-3%,-2%)' },
          '40%': { transform: 'translate(2%,3%)' },
          '60%': { transform: 'translate(-1%,2%)' },
          '80%': { transform: 'translate(3%,-1%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'pulse-slow': {
          '0%,100%': { opacity: '0.6' },
          '50%':     { opacity: '1' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        'blink': {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0' },
        },
      },
      animation: {
        'fade-up':    'fade-up 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
        'grain':      'grain 0.4s steps(1) infinite',
        'spin-slow':  'spin-slow 8s linear infinite',
        'pulse-slow': 'pulse-slow 3s ease-in-out infinite',
        'marquee':    'marquee 20s linear infinite',
        'blink':      'blink 1s step-end infinite',
      },
    },
  },
  plugins: [],
}
export default config
