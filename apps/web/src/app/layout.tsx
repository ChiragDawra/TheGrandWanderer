import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter, Fraunces } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import "./globals.css";

/* §3.3 — Display: Clash Display (self-hosted, Fontshare FFL license in src/fonts).
   Body: Inter. Serif accent: Fraunces (pull-quotes only). Inter/Fraunces are
   downloaded at build time by next/font and served from our origin. */
const clashDisplay = localFont({
  src: "../fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash-display",
  weight: "200 700",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/* Fraunces only appears in the below-the-fold pull-quote — never preload it,
   or its ~128KB competes with the LCP-critical display/body fonts (§3.5). */
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Chirag Dawra — Portfolio",
  description: "[PLACEHOLDER: one-line pitch — real copy comes from §5 of the master plan]",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${clashDisplay.variable} ${inter.variable} ${fraunces.variable}`}
    >
      <body className="antialiased">
        <SmoothScroll />
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
