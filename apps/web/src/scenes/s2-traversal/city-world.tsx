/**
 * S2 traversal city-world — WANDERER_CINEMATIC_PLAN §4-S2 (+§6 asset law).
 * The horizontally-scrolling night city the Wanderer swings across: four
 * 4800-wide SVG parallax strips (farthest haze → nearest rooftop band) over a
 * TRANSPARENT background — the scene owns the sky ramp. 100% code-authored,
 * generic silhouettes only. Perf law: flat fills + pattern windows, zero SVG
 * filters/gradients/masks — safe for transform-only world translation.
 * Layer 4 carries the five web-swing anchor structures (WEB_ANCHORS) and
 * layer 3 carries the empty billboard the camera yanks toward (BILLBOARD_RECT).
 * ~45 DOM nodes total.
 */

/* Exact tip coordinates (viewBox space) of the five layer-4 anchor structures,
   left→right: water tower, antenna mast, chimney stack, crane apex, rooftop
   mast. The scene aims each web line at these. */
export const WEB_ANCHORS: readonly [number, number][] = [
  [700, 186],
  [1650, 158],
  [2450, 226],
  [3350, 226],
  [4250, 186],
];

/* Exact billboard panel face (viewBox space) on layer 3 — the scene overlays
   the DOM hook-line text here during the web-grab beat. */
export const BILLBOARD_RECT = { x: 2540, y: 130, width: 520, height: 240 } as const;

/* Layer 1 — farthest haze mass: one contiguous low roofline, heights wander
   306–430 so no stretch of the 4800 width repeats. */
const LAYER_1 =
  "M0 600 V396 H90 V372 H170 V388 H260 V352 H340 V368 H430 V336 H520 V356 " +
  "H580 V322 H660 V344 H760 V376 H840 V352 H930 V330 H1010 V352 H1080 V386 " +
  "H1150 V360 H1240 V318 H1330 V342 H1420 V368 H1490 V398 H1560 V430 H1650 " +
  "V400 H1720 V366 H1810 V340 H1890 V360 H1980 V332 H2070 V352 H2140 V310 " +
  "H2230 V336 H2320 V362 H2410 V390 H2480 V420 H2570 V392 H2660 V358 H2750 " +
  "V336 H2840 V354 H2930 V318 H3020 V342 H3110 V370 H3180 V400 H3260 V428 " +
  "H3350 V396 H3440 V362 H3530 V332 H3620 V352 H3710 V306 H3800 V330 H3890 " +
  "V356 H3980 V382 H4060 V412 H4150 V378 H4240 V348 H4330 V366 H4420 V330 " +
  "H4510 V352 H4600 V380 H4700 V404 H4800 V600 Z";

/* Layer 2 — mid towers with art-deco crown setbacks, five clusters with full
   ground gaps between them so layer 1 reads through. */
const LAYER_2 =
  "M0 600 V300 H70 V262 H140 V330 H200 V238 H255 V222 H290 V238 H330 V344 " +
  "H400 V270 H470 V296 H520 V360 H590 V246 H660 V228 H700 V246 H745 V332 " +
  "H820 V286 H900 V352 H950 V600 Z " +
  "M1150 600 V340 H1215 V282 H1290 V310 H1350 V236 H1400 V218 H1440 V236 " +
  "H1480 V326 H1560 V262 H1640 V286 H1700 V352 H1770 V244 H1850 V270 H1915 " +
  "V330 H1990 V290 H2070 V314 H2150 V600 Z " +
  "M2350 600 V320 H2420 V268 H2490 V292 H2550 V352 H2620 V232 H2660 V214 " +
  "H2700 V232 H2745 V318 H2825 V276 H2905 V300 H2970 V356 H3050 V254 H3130 " +
  "V286 H3190 V340 H3250 V600 Z " +
  "M3500 600 V330 H3570 V272 H3640 V298 H3700 V226 H3745 V208 H3785 V226 " +
  "H3830 V336 H3910 V262 H3990 V288 H4050 V348 H4130 V246 H4210 V274 H4280 " +
  "V322 H4400 V600 Z " +
  "M4550 600 V314 H4620 V258 H4700 V286 H4800 V600 Z";

/* Layer 3 — big distinct towers on low podium bands (560), two thin antenna
   spires; the 2350–2540 and 3060–3200 gaps give the billboard clear air. */
const LAYER_3 =
  "M60 600 V320 H140 V560 H180 V240 H260 V264 H300 V560 H360 V180 H450 " +
  "V208 H500 V560 H560 V300 H640 V560 H690 V350 H760 V600 Z " +
  "M950 600 V352 H1020 V560 H1060 V232 H1150 V560 H1200 V150 H1230 V138 " +
  "H1258 V150 H1290 V560 H1350 V276 H1440 V560 H1500 V330 H1560 V600 Z " +
  "M1750 600 V310 H1830 V560 H1880 V196 H1980 V226 H2030 V560 H2090 V286 " +
  "H2170 V560 H2220 V344 H2300 V368 H2350 V600 Z " +
  "M3200 600 V336 H3280 V560 H3330 V210 H3420 V240 H3470 V560 H3530 V300 " +
  "H3620 V560 H3670 V170 H3700 V158 H3730 V170 H3760 V560 H3820 V370 H3880 " +
  "V600 Z " +
  "M4000 600 V320 H4090 V560 H4140 V200 H4230 V230 H4290 V560 H4350 V360 " +
  "H4440 V560 H4500 V300 H4600 V600 Z " +
  "M4680 600 V380 H4800 V600 Z " +
  "M1240 138 H1246 V86 H1240 Z M3696 158 H3702 V108 H3696 Z";

/* Billboard support: two posts + thin catwalk line under the panel face. */
const BILLBOARD_SUPPORT =
  "M2620 600 H2636 V378 H2620 Z M2964 600 H2980 V378 H2964 Z " +
  "M2520 372 H3080 V380 H2520 Z";

/* Layer 4 — nearest rooftop band the camera skims (parapet tops 410–480,
   bulkhead bumps, three full gaps) plus the five anchor structures:
   water tower (700), antenna mast (1650), chimney (2450), tower crane
   (3350), knobbed rooftop mast (4250). */
const LAYER_4 =
  "M0 600 V440 H120 V410 H180 V440 H310 V470 H430 V420 H520 V448 H660 " +
  "V320 H740 V448 H860 V478 H980 V440 H1080 V600 Z " +
  "M330 470 V448 H374 V470 Z " +
  "M676 320 V282 H684 V320 Z M716 320 V282 H724 V320 Z " +
  "M664 282 V218 L700 186 L736 218 V282 Z " +
  "M1180 600 V460 H1300 V430 H1420 V456 H1540 V600 Z " +
  "M1600 600 V400 H1710 V444 H1840 V416 H1980 V460 H2100 V432 H2200 V600 Z " +
  "M1646 400 V166 H1654 V400 Z " +
  "M1630 240 H1670 V246 H1630 Z M1636 300 H1664 V306 H1636 Z " +
  "M2280 600 V450 H2380 V420 H2540 V468 H2700 V440 H2820 V600 Z " +
  "M2418 420 L2432 240 H2468 L2482 420 Z M2426 240 H2474 V226 H2426 Z " +
  "M2600 468 V446 H2648 V468 Z " +
  "M3000 600 V470 H3120 V430 H3240 V450 H3300 V440 H3430 V464 H3560 V436 " +
  "H3700 V460 H3820 V600 Z " +
  "M3342 440 V268 H3358 V440 Z M3230 268 H3495 V280 H3230 Z " +
  "M3342 268 L3350 226 L3358 268 Z " +
  "M3442 280 H3446 V306 H3442 Z M3434 306 H3454 V320 H3434 Z " +
  "M3920 600 V448 H4040 V420 H4140 V444 H4200 V340 H4300 V444 H4420 V472 " +
  "H4560 V440 H4680 V466 H4800 V600 Z " +
  "M4470 472 V452 H4516 V472 Z " +
  "M4246 340 V200 H4254 V340 Z M4242 200 H4258 V186 H4242 Z";

const SVG_PROPS = {
  className: "absolute inset-0 h-full w-full",
  viewBox: "0 0 4800 600",
  preserveAspectRatio: "xMidYMax slice",
} as const;

/* Two irregular lit-window tiles so repeated fills never read as a grid. */
function WindowDefs({ idA, idB }: { idA: string; idB: string }) {
  return (
    <defs>
      <pattern id={idA} width="26" height="34" patternUnits="userSpaceOnUse">
        <rect x="2" y="4" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.5" />
        <rect x="12" y="2" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.28" />
        <rect x="20" y="13" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.46" />
        <rect x="6" y="21" width="4" height="6" fill="var(--accent-amber)" fillOpacity="0.34" />
        <rect x="16" y="27" width="4" height="5" fill="var(--accent-amber)" fillOpacity="0.42" />
      </pattern>
      <pattern id={idB} width="30" height="28" patternUnits="userSpaceOnUse">
        <rect x="3" y="3" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.4" />
        <rect x="14" y="8" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.5" />
        <rect x="23" y="2" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.3" />
        <rect x="8" y="17" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.45" />
        <rect x="19" y="22" width="5" height="4" fill="var(--accent-amber)" fillOpacity="0.36" />
      </pattern>
    </defs>
  );
}

export default function CityWorld({ className = "" }: { className?: string }) {
  return (
    <div
      data-s2-city=""
      aria-hidden="true"
      className={`relative overflow-visible ${className}`}
    >
      <svg {...SVG_PROPS} data-s2-layer="1">
        <path d={LAYER_1} fill="#171b33" fillOpacity="0.5" />
      </svg>

      <svg {...SVG_PROPS} data-s2-layer="2">
        <path d={LAYER_2} fill="#12162c" fillOpacity="0.7" />
      </svg>

      <svg {...SVG_PROPS} data-s2-layer="3">
        <WindowDefs idA="s2-win-a3" idB="s2-win-b3" />
        <path d={LAYER_3} fill="#0d1126" fillOpacity="0.9" />
        <path d={BILLBOARD_SUPPORT} fill="#0d1126" fillOpacity="0.9" />
        <rect
          x={BILLBOARD_RECT.x}
          y={BILLBOARD_RECT.y}
          width={BILLBOARD_RECT.width}
          height={BILLBOARD_RECT.height}
          fill="#0a0e20"
        />
        <rect
          x="2547"
          y="137"
          width="506"
          height="226"
          fill="none"
          stroke="var(--accent-amber)"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        <rect x="1204" y="160" width="80" height="380" fill="url(#s2-win-a3)" opacity="0.5" />
        <rect x="4146" y="212" width="78" height="330" fill="url(#s2-win-b3)" opacity="0.45" />
      </svg>

      <svg {...SVG_PROPS} data-s2-layer="4">
        <WindowDefs idA="s2-win-a4" idB="s2-win-b4" />
        <path d={LAYER_4} fill="var(--ink)" />
        {/* Beacon on the antenna-mast anchor tip. */}
        <rect x="1646" y="158" width="8" height="8" fill="var(--accent-amber)" fillOpacity="0.9" />
        <rect x="666" y="330" width="68" height="250" fill="url(#s2-win-a4)" opacity="0.8" />
        <rect x="4206" y="350" width="88" height="230" fill="url(#s2-win-b4)" opacity="0.75" />
        <rect x="3310" y="450" width="88" height="130" fill="url(#s2-win-a4)" opacity="0.6" />
      </svg>
    </div>
  );
}
