import type { Metadata } from 'next'
import { Playfair_Display, Space_Grotesk, Space_Mono } from 'next/font/google'
import './globals.css'
import { tokensToCss } from '@/lib/tokens'
import SmoothScroll from '@/features/scroll/SmoothScroll'
import CustomCursor from '@/components/ui/CustomCursor'
import ProgressBar from '@/components/ui/ProgressBar'

const playfair = Playfair_Display({
  subsets:  ['latin'],
  variable: '--font-playfair',
  display:  'swap',
})
const grotesk = Space_Grotesk({
  subsets:  ['latin'],
  variable: '--font-grotesk',
  display:  'swap',
})
const mono = Space_Mono({
  subsets:  ['latin'],
  variable: '--font-mono',
  weight:   ['400', '700'],
  display:  'swap',
})

export const metadata: Metadata = {
  title:       'Chirag Dawra — Developer · Designer · Explorer',
  description: 'A journey through who I am — the builder, the listener, the wanderer.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${grotesk.variable} ${mono.variable}`}>
      <head>
        {/*
          Design tokens, generated from lib/tokens.ts — the single
          source that tailwind.config.ts also reads. Server-rendered
          into <head> so the custom properties exist before first
          paint, and so there is no codegen step to fall out of date.
        */}
        <style dangerouslySetInnerHTML={{ __html: tokensToCss() }} />
      </head>
      <body>
        <SmoothScroll />
        <CustomCursor />
        <ProgressBar />
        {children}
      </body>
    </html>
  )
}
