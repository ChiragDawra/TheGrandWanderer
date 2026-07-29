import type { PaletteKey } from '@/lib/tokens'

/*
  Chapter 06 — Journal.

  Two kinds of content share this chapter: the travel entries, which
  are the spreads themselves, and the music ephemera, which are the
  things tucked between pages.
*/

export interface Entry {
  num: string
  place: string
  region: string
  lat: string
  lon: string
  /** The entry itself, in the author's voice. */
  note: string
  tag: string
  year: string
  temp: string
  accent: PaletteKey
}

/*
  Migrated from the retired TravelSection. Each destination carried a
  three-stop gradient in raw hex — roughly fourteen colours that
  existed in no token system — which the paper/ink surfaces replace.
*/
export const ENTRIES: Entry[] = [
  {
    num: '01',
    place: 'Manali',
    region: 'Himachal Pradesh, India',
    lat: '32.2432° N',
    lon: '77.1892° E',
    note: 'Where the mountains make you feel small in the best possible way. The kind of silence that rewrites you.',
    tag: 'ALTITUDE · SOLITUDE',
    year: '2023',
    temp: '−8°C',
    accent: 'navy-400',
  },
  {
    num: '02',
    place: 'Goa',
    region: 'West Coast, India',
    lat: '15.2993° N',
    lon: '74.1240° E',
    note: 'Portuguese tiles, feni at sunset, and the kind of laziness that feels earned. Creativity likes humidity.',
    tag: 'COAST · CULTURE',
    year: '2022',
    temp: '32°C',
    accent: 'brass-500',
  },
  {
    num: '03',
    place: 'Jaipur',
    region: 'Rajasthan, India',
    lat: '26.9124° N',
    lon: '75.7873° E',
    note: 'Pink walls that turn gold at 5pm. A city where every corner looks like a painting someone forgot to hang.',
    tag: 'HERITAGE · COLOUR',
    year: '2024',
    temp: '28°C',
    accent: 'brass-700',
  },
  {
    num: '04',
    place: 'Mumbai',
    region: 'Maharashtra, India',
    lat: '19.0760° N',
    lon: '72.8777° E',
    note: 'A city that never lets you slow down long enough to doubt yourself. The chaos is the creative brief.',
    tag: 'ENERGY · AMBITION',
    year: '2023',
    temp: '35°C',
    accent: 'brass-400',
  },
  {
    num: '05',
    place: 'Next Stop?',
    region: 'TBD · Somewhere new',
    lat: '??° N',
    lon: '??° E',
    note: 'The next page is always blank. I go to places to collect feelings I haven’t named yet.',
    tag: 'UNKNOWN · UPCOMING',
    year: '2025',
    temp: '?°C',
    accent: 'brass-300',
  },
]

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
