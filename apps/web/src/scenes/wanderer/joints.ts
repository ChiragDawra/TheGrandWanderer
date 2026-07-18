/**
 * Pivot coordinates for the Wanderer rig (`./rig.tsx`), in its 200x320
 * viewBox. Each entry is the exact joint center the matching `data-w` group
 * must rotate around (e.g. GSAP `svgOrigin: "119 82"` for `armUR`).
 *
 * Key      -> data-w attribute
 * head     -> "head"      (neck base)
 * armUR    -> "arm-u-r"   (right shoulder)
 * armFR    -> "arm-f-r"   (right elbow)
 * handR    -> "hand-r"    (right wrist)
 * armUL    -> "arm-u-l"   (left shoulder)
 * armFL    -> "arm-f-l"   (left elbow)
 * handL    -> "hand-l"    (left wrist)
 * legTR    -> "leg-t-r"   (right hip)
 * legSR    -> "leg-s-r"   (right knee)
 * footR    -> "foot-r"    (right ankle)
 * legTL    -> "leg-t-l"   (left hip)
 * legSL    -> "leg-s-l"   (left knee)
 * footL    -> "foot-l"    (left ankle)
 * figure   -> "figure"    (pelvis center)
 */
export const JOINTS = {
  head: [100, 62],
  armUR: [119, 82],
  armFR: [130, 124],
  handR: [135, 162],
  armUL: [81, 82],
  armFL: [70, 124],
  handL: [65, 162],
  legTR: [110, 158],
  legSR: [116, 214],
  footR: [118, 280],
  legTL: [90, 158],
  legSL: [84, 214],
  footL: [82, 280],
  figure: [100, 153],
} as const;

export type JointName = keyof typeof JOINTS;
