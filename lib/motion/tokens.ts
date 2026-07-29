/*
  Motion tokens. Bible 04-Motion-Language: "Animation tells the story."

  The `standard` curve was previously hand-written as the literal
  [0.22, 1, 0.36, 1] in six separate files. It lives here now.

  There is no bounce/overshoot curve in this set, deliberately — the
  bible forbids bounce, and paper does not bounce.
*/

export const ease = {
  /** General purpose. Fast out, long settle. */
  standard: [0.22, 1, 0.36, 1],
  /** Physical objects entering — heavier, more weighted than standard. */
  paper: [0.16, 1, 0.30, 1],
  /** Stamps and seals. Sharp arrival, hard stop, no rebound. */
  stamp: [0.70, 0.00, 0.20, 1],
} as const

export const duration = {
  instant: 0.15,
  quick:   0.30,
  base:    0.60,
  slow:    1.00,
  /** Chapter-seam transitions. */
  page:    1.20,
} as const

/** Travel distances in px. Kept small — this is editorial, not kinetic. */
export const distance = {
  sm: 8,
  md: 16,
  lg: 32,
} as const

/** Default gap between staggered children. */
export const stagger = 0.06
