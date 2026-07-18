/**
 * S0 title-card skyline — WANDERER_CINEMATIC_PLAN §4-S0 (+§6 asset law).
 * Four stacked SVG parallax planes over a dusk gradient ramp. 100% code-authored
 * (no external assets, license-free), generic NYC-flavored silhouettes only.
 * Perf law: flat fills, zero SVG filters/masks — safe for transform+opacity
 * parallax applied by the parent scene. ~42 DOM nodes total.
 */

/* Farthest haze mass — contiguous stepped roofline, mid-composition emphasis. */
const LAYER_1 =
  "M0 360 V292 H70 V272 H130 V284 H185 V256 H260 V268 H330 V244 H390 V260 " +
  "H470 V232 H540 V248 H600 V218 H680 V238 H740 V200 H820 V230 H890 V250 " +
  "H960 V226 H1030 V246 H1100 V262 H1170 V240 H1250 V266 H1320 V252 H1380 " +
  "V278 H1440 V360 Z";

/* Mid-far towers with art-deco setbacks; waterfront band on the right. */
const LAYER_2 =
  "M0 360 V262 H56 V238 H112 V306 H150 V222 H216 V206 H252 V222 H288 V310 " +
  "H330 V198 H392 V214 H430 V314 H470 V230 H520 V186 H600 V210 H648 V316 " +
  "H700 V174 H770 V200 H812 V308 H860 V206 H930 V228 H986 V312 H1030 V218 " +
  "H1096 V244 H1150 V332 H1440 V360 Z";

/* Suspension-bridge suggestion: two pylons, deck band, main-cable crescent,
   back-stays. Generic form, no real landmark. */
const LAYER_2_BRIDGE =
  "M1216 332 H1226 V254 H1216 Z " +
  "M1392 332 H1402 V254 H1392 Z " +
  "M1226 258 Q1309 322 1392 258 L1392 268 Q1309 330 1226 268 Z " +
  "M1216 260 L1150 322 L1150 330 L1216 270 Z " +
  "M1402 260 L1440 296 L1440 306 L1402 270 Z " +
  "M1150 330 H1440 V338 H1150 Z";

/* Mid-near: distinct towers, rooftop bulkheads (roof steps), one water tower
   (tank + legs subpaths) and two antenna spires. */
const LAYER_3 =
  "M0 360 V190 H80 V348 H120 V158 H200 V176 H238 V348 H280 V210 H356 V132 " +
  "H420 V152 H458 V348 H500 V168 H540 V158 H566 V168 H590 V348 H640 V118 " +
  "H730 V142 H776 V348 H830 V176 H856 V166 H880 V176 H910 V348 H960 V146 " +
  "H1050 V348 H1094 V196 H1180 V348 H1230 V164 H1252 V152 H1276 V164 H1310 " +
  "V186 H1352 V348 H1394 V204 H1440 V360 Z " +
  "M304 194 V178 L318 170 L332 178 V194 Z " +
  "M308 210 V194 H311 V210 Z M325 210 V194 H328 V210 Z " +
  "M680 118 H684 V70 H680 Z M383 132 H386 V94 H383 Z";

/* Nearest, near-black: tallest cluster off-center in the left third, full
   ground gaps, two water towers, bulkheads, twin antennas. */
const LAYER_4 =
  "M0 360 V150 H90 V360 H140 V96 H260 V128 H310 V360 H348 V54 H470 V88 " +
  "H530 V360 H560 V120 H660 V360 H712 V180 H736 V168 H762 V180 H800 V360 " +
  "H850 V152 H872 V140 H898 V152 H950 V360 H1010 V200 H1040 V188 H1068 " +
  "V200 H1130 V360 H1190 V168 H1300 V360 H1360 V140 H1440 V360 Z " +
  "M404 54 H409 V14 H404 Z M196 96 H200 V60 H196 Z " +
  "M596 102 V86 L612 76 L628 86 V102 Z " +
  "M601 120 V102 H605 V120 Z M619 120 V102 H623 V120 Z " +
  "M1226 150 V136 L1241 128 L1256 136 V150 Z " +
  "M1231 168 V150 H1235 V168 Z M1247 168 V150 H1251 V168 Z";

const SVG_PROPS = {
  className: "absolute bottom-0 left-0 h-full w-full",
  viewBox: "0 0 1440 360",
  preserveAspectRatio: "xMidYMax slice",
} as const;

/* Two irregular lit-window tiles so repeated fills never read as a grid. */
function WindowDefs({ idA, idB }: { idA: string; idB: string }) {
  return (
    <defs>
      <pattern id={idA} width="26" height="34" patternUnits="userSpaceOnUse">
        <rect x="2" y="4" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.5" />
        <rect x="12" y="2" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.28" />
        <rect x="20" y="13" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.55" />
        <rect x="6" y="21" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.34" />
        <rect x="16" y="27" width="4" height="5" fill="var(--accent-amber)" fillOpacity="0.45" />
      </pattern>
      <pattern id={idB} width="30" height="28" patternUnits="userSpaceOnUse">
        <rect x="3" y="3" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.42" />
        <rect x="14" y="8" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.55" />
        <rect x="23" y="2" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.3" />
        <rect x="8" y="17" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.5" />
        <rect x="19" y="22" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.36" />
      </pattern>
    </defs>
  );
}

export default function Skyline({ className = "" }: { className?: string }) {
  return (
    <div
      data-skyline=""
      aria-hidden="true"
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          "radial-gradient(ellipse 70% 30% at 50% 100%, color-mix(in srgb, var(--accent-amber) 26%, transparent) 0%, transparent 70%), " +
          "linear-gradient(to bottom, var(--ink) 0%, var(--dusk-indigo) 42%, var(--dusk-violet) 68%, var(--dusk-magenta) 100%)",
      }}
    >
      <svg {...SVG_PROPS} data-skyline-layer="1">
        <path d={LAYER_1} fill="#141830" fillOpacity="0.6" />
      </svg>

      <svg {...SVG_PROPS} data-skyline-layer="2">
        <path d={LAYER_2} fill="#10142a" fillOpacity="0.78" />
        <path d={LAYER_2_BRIDGE} fill="#10142a" fillOpacity="0.78" />
      </svg>

      <svg {...SVG_PROPS} data-skyline-layer="3">
        <WindowDefs idA="s0-win-a3" idB="s0-win-b3" />
        <path d={LAYER_3} fill="#0c1024" fillOpacity="0.92" />
        <rect x="130" y="174" width="58" height="168" fill="url(#s0-win-a3)" opacity="0.55" />
        <rect x="970" y="162" width="68" height="176" fill="url(#s0-win-b3)" opacity="0.5" />
      </svg>

      <svg {...SVG_PROPS} data-skyline-layer="4">
        <WindowDefs idA="s0-win-a4" idB="s0-win-b4" />
        <path d={LAYER_4} fill="var(--ink)" />
        <rect x="152" y="112" width="96" height="232" fill="url(#s0-win-a4)" opacity="0.85" />
        <rect x="360" y="72" width="98" height="272" fill="url(#s0-win-b4)" opacity="0.9" />
        <rect x="1022" y="216" width="96" height="128" fill="url(#s0-win-a4)" opacity="0.7" />
      </svg>
    </div>
  );
}
