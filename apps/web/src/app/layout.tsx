import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter, Fraunces, Anton, Bangers, Rye, Special_Elite } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import "./globals.css";

/* Type system v2 (WANDERER_CINEMATIC_PLAN §3.3). Only Anton preloads — it is
   the S0 title slam, the LCP element. Everything else lazy-loads on use.
   Clash Display retires from / but stays loadable for /admin. */
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const bangers = Bangers({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bangers",
  display: "swap",
  preload: false,
});

const rye = Rye({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-rye",
  display: "swap",
  preload: false,
});

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-special-elite",
  display: "swap",
  preload: false,
});

const clashDisplay = localFont({
  src: "../fonts/ClashDisplay-Variable.woff2",
  variable: "--font-clash-display",
  weight: "200 700",
  display: "swap",
  preload: false,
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
      className={`${anton.variable} ${bangers.variable} ${rye.variable} ${specialElite.variable} ${clashDisplay.variable} ${inter.variable} ${fraunces.variable}`}
    >
      <body className="antialiased">
        <SmoothScroll />
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
