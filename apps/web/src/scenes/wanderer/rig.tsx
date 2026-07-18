/**
 * The Wanderer — layered SVG character rig (WANDERER_CINEMATIC_PLAN.md §3.1).
 *
 * Original masked web-slinger. Charcoal suit + amber piping, angular white-out
 * lenses. No webbing, no emblem, no red/blue — see §2 legal guardrails.
 *
 * Server-safe: no hooks, no client directive, no imports. Pose engines rotate
 * the `data-w` groups around the pivots exported from `./joints` — every
 * neutral-pose slant is baked into the shapes (static `transform` on rects,
 * never on groups), so runtime transforms on groups start from identity.
 *
 * Segments overlap their parent joints by ~6px with rounded caps: rotating any
 * group ±120° keeps the silhouette closed.
 */

const SUIT = "#1C2230"; // near-side suit charcoal
const SUIT_FAR = "#181E2C"; // right-side (far) limbs, slightly darker for depth
const GEAR = "#161B27"; // near-side gloves + boots
const GEAR_FAR = "#141924"; // far-side gloves + boots
const AMBER = "#E8A33D"; // piping seams, lens trim, wrist device
const LENS = "#F5F8FA"; // white-out lenses, cartridge windows

export default function WandererRig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 320"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className={className}
    >
      <g data-w="figure">
        <g data-w="torso">
          {/* neck + chest + pelvis */}
          <rect x={94} y={54} width={12} height={20} rx={4} fill={SUIT} />
          <path
            d="M84 70 L116 70 Q123 70 122 78 L118 134 Q117 143 108 143 L92 143 Q83 143 82 134 L78 78 Q77 70 84 70 Z"
            fill={SUIT}
          />
          <rect x={84} y={140} width={32} height={26} rx={9} fill={SUIT} />
          {/* belt piping */}
          <rect x={85} y={147} width={30} height={3} rx={1.5} fill={AMBER} />

          {/* ---- head: mask + lenses, pivot at neck (100,62) ---- */}
          <g data-w="head">
            <path
              d="M85 44 Q85 28 101 28 Q115 28 115 42 Q115 52 110 57 Q104 62 95 60 Q85 58 85 44 Z"
              fill={SUIT}
            />
            {/* far lens (sliver past the profile edge) + near lens, amber trim rings */}
            <path
              d="M86 40 L91 38.5 L90.5 46 L86 45.5 Z"
              fill={LENS}
              stroke={AMBER}
              strokeWidth={1.6}
            />
            <path
              d="M94 39 L111 34 L109 45 L96 46 Z"
              fill={LENS}
              stroke={AMBER}
              strokeWidth={1.8}
            />
          </g>

          {/* ---- right arm (far side), pivot at shoulder (119,82) ---- */}
          <g data-w="arm-u-r">
            <rect
              x={112.5}
              y={76}
              width={13}
              height={52}
              rx={6.5}
              fill={SUIT_FAR}
              transform="rotate(-15 119 82)"
            />
            <rect
              x={121}
              y={78}
              width={2}
              height={46}
              rx={1}
              fill={AMBER}
              transform="rotate(-15 119 82)"
            />
            <g data-w="arm-f-r">
              <rect
                x={124.5}
                y={118}
                width={11}
                height={48}
                rx={5.5}
                fill={SUIT_FAR}
                transform="rotate(-8 130 124)"
              />
              <rect
                x={132}
                y={122}
                width={2}
                height={40}
                rx={1}
                fill={AMBER}
                transform="rotate(-8 130 124)"
              />
              <g data-w="hand-r">
                <rect
                  x={129}
                  y={158}
                  width={12}
                  height={16}
                  rx={5}
                  fill={GEAR_FAR}
                  transform="rotate(-8 135 162)"
                />
                <rect
                  x={129.5}
                  y={158}
                  width={11}
                  height={2.5}
                  rx={1.25}
                  fill={AMBER}
                  transform="rotate(-8 135 162)"
                />
              </g>
            </g>
          </g>

          {/* ---- left arm (near side, carries wrist device), pivot (81,82) ---- */}
          <g data-w="arm-u-l">
            <rect
              x={74.5}
              y={76}
              width={13}
              height={52}
              rx={6.5}
              fill={SUIT}
              transform="rotate(15 81 82)"
            />
            <rect
              x={77}
              y={78}
              width={2}
              height={46}
              rx={1}
              fill={AMBER}
              transform="rotate(15 81 82)"
            />
            <g data-w="arm-f-l">
              <rect
                x={64.5}
                y={118}
                width={11}
                height={48}
                rx={5.5}
                fill={SUIT}
                transform="rotate(8 70 124)"
              />
              <rect
                x={66}
                y={122}
                width={2}
                height={40}
                rx={1}
                fill={AMBER}
                transform="rotate(8 70 124)"
              />
              {/* amber wrist device: rectangular bracer, 2 cartridge windows */}
              <rect
                x={60.5}
                y={140}
                width={13}
                height={12}
                rx={2}
                fill={AMBER}
                transform="rotate(8 70 124)"
              />
              <rect
                x={63}
                y={142.5}
                width={3}
                height={5}
                rx={1}
                fill={LENS}
                transform="rotate(8 70 124)"
              />
              <rect
                x={68.5}
                y={142.5}
                width={3}
                height={5}
                rx={1}
                fill={LENS}
                transform="rotate(8 70 124)"
              />
              <g data-w="hand-l">
                <rect
                  x={59}
                  y={158}
                  width={12}
                  height={16}
                  rx={5}
                  fill={GEAR}
                  transform="rotate(8 65 162)"
                />
                <rect
                  x={59.5}
                  y={158}
                  width={11}
                  height={2.5}
                  rx={1.25}
                  fill={AMBER}
                  transform="rotate(8 65 162)"
                />
              </g>
            </g>
          </g>

          {/* ---- right leg (far side), pivot at hip (110,158) ---- */}
          <g data-w="leg-t-r">
            <rect
              x={103}
              y={152}
              width={15}
              height={64}
              rx={7.5}
              fill={SUIT_FAR}
              transform="rotate(-6 110 158)"
            />
            <rect
              x={112}
              y={154}
              width={2}
              height={58}
              rx={1}
              fill={AMBER}
              transform="rotate(-6 110 158)"
            />
            <g data-w="leg-s-r">
              <rect
                x={110}
                y={208}
                width={12}
                height={72}
                rx={6}
                fill={SUIT_FAR}
                transform="rotate(-2 116 214)"
              />
              <rect
                x={117}
                y={210}
                width={2}
                height={64}
                rx={1}
                fill={AMBER}
                transform="rotate(-2 116 214)"
              />
              <g data-w="foot-r">
                <path
                  d="M111 270 Q111 268 113 268 L123 268 Q125 268 125 270 L125 283 L133 288 Q138 291 137 295 Q136 300 130 300 L116 300 Q111 300 111 295 Z"
                  fill={GEAR_FAR}
                />
                <rect x={111.5} y={272} width={13} height={2.5} rx={1.25} fill={AMBER} />
              </g>
            </g>
          </g>

          {/* ---- left leg (near side), pivot at hip (90,158) ---- */}
          <g data-w="leg-t-l">
            <rect
              x={82}
              y={152}
              width={15}
              height={64}
              rx={7.5}
              fill={SUIT}
              transform="rotate(6 90 158)"
            />
            <rect
              x={86}
              y={154}
              width={2}
              height={58}
              rx={1}
              fill={AMBER}
              transform="rotate(6 90 158)"
            />
            <g data-w="leg-s-l">
              <rect
                x={78}
                y={208}
                width={12}
                height={72}
                rx={6}
                fill={SUIT}
                transform="rotate(2 84 214)"
              />
              <rect
                x={81}
                y={210}
                width={2}
                height={64}
                rx={1}
                fill={AMBER}
                transform="rotate(2 84 214)"
              />
              <g data-w="foot-l">
                <path
                  d="M75 270 Q75 268 77 268 L87 268 Q89 268 89 270 L89 283 L97 288 Q102 291 101 295 Q100 300 94 300 L80 300 Q75 300 75 295 Z"
                  fill={GEAR}
                />
                <rect x={75.5} y={272} width={13} height={2.5} rx={1.25} fill={AMBER} />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
