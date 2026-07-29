import type { PaletteKey } from '@/lib/tokens'

/*
  Music ephemera for chapter 06 Journal.

  Salvaged from the orphaned SoundSection, which was fully built
  (321 lines) but never imported by anything. In the approved scene
  hierarchy this content returns as tucked-in inserts on the journal
  spread — ticket stubs and sleeve notes rather than a standalone
  chapter with its own bars-and-lists layout.

  Accents are palette keys, not hex. The originals used raw #F5E642
  and #5C7A6A; neon is cut from the system entirely and the muted
  green folded into the navy family.
*/

export interface Genre {
  name: string
  /** Affinity, 0-100. */
  pct: number
  accent: PaletteKey
}

export const GENRES: Genre[] = [
  { name: 'Indie / Alternative', pct: 88, accent: 'brass-500' },
  { name: 'Electronic / Synth',  pct: 76, accent: 'brass-400' },
  { name: 'Jazz & Soul',         pct: 62, accent: 'brass-300' },
  { name: 'Ambient / Cinematic', pct: 70, accent: 'navy-400' },
]

export const ARTISTS: string[] = [
  'Arctic Monkeys', 'Bon Iver', 'Tame Impala', 'Radiohead',
  'Nick Drake', 'Khruangbin', 'Brian Eno', 'LCD Soundsystem',
]

export interface Track {
  title: string
  artist: string
  dur: string
}

export const TRACKS: Track[] = [
  { title: 'Do I Wanna Know?',            artist: 'Arctic Monkeys', dur: '4:32' },
  { title: 'Skinny Love',                 artist: 'Bon Iver',       dur: '3:57' },
  { title: 'The Less I Know The Better',  artist: 'Tame Impala',    dur: '3:36' },
  { title: 'Karma Police',                artist: 'Radiohead',      dur: '4:21' },
  { title: 'Flora',                       artist: 'Nick Drake',     dur: '3:04' },
]
