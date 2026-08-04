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

const TITLE = 'Chirag Dawra — Developer · Designer · Explorer'
const DESCRIPTION =
  'A journey through who I am — the builder, the listener, the wanderer.'

/*
  metadataBase resolves relative URLs in the tags below. It is read from
  the environment rather than hard-coded so preview deployments describe
  themselves and not production: set NEXT_PUBLIC_SITE_URL once the custom
  domain is live, otherwise Vercel supplies VERCEL_URL per deployment.
*/
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:        TITLE,
  description:  DESCRIPTION,
  openGraph: {
    title:       TITLE,
    description: DESCRIPTION,
    url:         '/',
    siteName:    'The Grand Wanderer',
    locale:      'en_US',
    type:        'website',
  },
  twitter: {
    card:        'summary_large_image',
    title:       TITLE,
    description: DESCRIPTION,
  },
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
