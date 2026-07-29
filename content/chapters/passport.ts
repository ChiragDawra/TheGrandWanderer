/*
  Chapter 02 — Passport.

  ─── DRAFT COPY ────────────────────────────────────────────────
  `declaration` and `signatureNote` below did not exist anywhere in
  the old site. They are written in the voice of the Arrival tagline
  ("I build interfaces people remember and backends that hold up
  under pressure") and are meant to be replaced with your own words.
  Everything else on this page is migrated real content.
  ───────────────────────────────────────────────────────────────
*/

export const PASSPORT_FIELDS = [
  { label: 'Type',        value: 'ENGINEER' },
  { label: 'Code',        value: 'IND' },
  { label: 'Passport No', value: 'GW·0001' },
  { label: 'Authority',   value: 'SELF-ISSUED' },
] as const

export const PASSPORT_DETAILS = [
  { label: 'Surname',      value: 'Dawra' },
  { label: 'Given Names',  value: 'Chirag' },
  { label: 'Nationality',  value: 'Indian' },
  { label: 'Place of Issue', value: 'Rajpura, Punjab' },
  { label: 'Disciplines',  value: 'Backend · Security · AI/ML · Interfaces' },
  { label: 'Status',       value: 'Open to opportunities' },
] as const

/** DRAFT — replace with your own. */
export const DECLARATION =
  'The holder of this document builds things that are meant to last longer than ' +
  'the demo. He is interested in the unglamorous half of the work — the schema ' +
  'that stays correct under load, the error nobody sees because it was caught ' +
  'upstream — and equally in the half people actually feel: the interface that ' +
  'explains itself. He travels between the two on purpose.'

/** DRAFT — replace with your own. */
export const SIGNATURE_NOTE = 'Signed in ink, revised often.'

/**
 * Stamps collected on the page. `note` surfaces on hover — what each
 * one commemorates. Rotation is fixed per stamp so the layout stays
 * deterministic between server and client.
 *
 * `top`/`left` are percentages of the document. They deliberately run
 * past the right edge so the stamps read as pressed onto the margin
 * and hanging off it — placing them further in put them straight over
 * the field values and the declaration, which is unreadable.
 */
export const STAMPS = [
  { code: 'BUILD',  year: '2023', note: 'First production deploy that stayed up.',      rotate: -8, top: 4,  left: 90 },
  { code: 'SECURE', year: '2024', note: 'Started treating security as a design input.', rotate: 6,  top: 26, left: 96 },
  { code: 'SHIP',   year: '2024', note: 'Sentinel Ops hit 96% mAP50 and went live.',    rotate: -4, top: 48, left: 91 },
  { code: 'WANDER', year: '2025', note: 'Four states, one notebook, no fixed desk.',    rotate: 10, top: 68, left: 97 },
] as const
