import type { Metadata } from 'next'
import { Playfair_Display, Space_Grotesk, Space_Mono } from 'next/font/google'
import './globals.css'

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
      <body className="antialiased">{children}</body>
    </html>
  )
}
