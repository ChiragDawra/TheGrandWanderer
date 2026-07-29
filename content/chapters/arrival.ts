/*
  Chapter 01 — Arrival.
  Migrated from the retired IntroSection.
*/

export const IDENTITY = {
  given:   'Chirag',
  family:  'Dawra',
  roles: [
    'Full-Stack Engineer',
    'Security-Minded Builder',
    'Interface Designer',
  ],
  tagline:
    'I build interfaces people remember and backends that hold up under pressure — ' +
    'this site is both a portfolio and a working demo of that.',
  base:   'Rajpura, Punjab',
  reach:  'Global',
  /** Rajpura. Used as the origin marker on the Expedition Map. */
  lat: '30.4849° N',
  lon: '76.5946° E',
} as const

export const DISCIPLINES = ['Backend', 'Security', 'AI / ML', 'Interfaces'] as const
