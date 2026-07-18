/**
 * S1 foreground plane (§4-S1): the rooftop the Wanderer perches on. Parapet
 * wall with coping, roof-access bulkhead, AC unit and vent silhouettes.
 * Code-authored, flat fills, no filters — parallax-safe (§3.4).
 */
export default function Rooftop({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 1440 220"
      preserveAspectRatio="xMidYMax slice"
    >
      {/* Parapet wall + coping cap */}
      <rect x="0" y="64" width="1440" height="156" fill="var(--ink)" />
      <rect x="0" y="56" width="1440" height="12" fill="#131828" />
      {/* Roof-access bulkhead, left third (perch spot) */}
      <path d="M60 56 h150 v-44 h18 v-10 h-186 v10 h18 Z" fill="#0d1120" />
      <rect x="60" y="2" width="150" height="8" fill="#131828" />
      {/* AC unit + fan ring suggestion */}
      <rect x="1080" y="18" width="120" height="38" rx="3" fill="#0d1120" />
      <rect x="1092" y="26" width="28" height="22" rx="11" fill="#131828" />
      <rect x="1150" y="26" width="40" height="4" fill="#131828" />
      <rect x="1150" y="36" width="40" height="4" fill="#131828" />
      {/* Pipe vents */}
      <rect x="880" y="30" width="10" height="26" fill="#0d1120" />
      <rect x="874" y="24" width="22" height="8" rx="4" fill="#0d1120" />
      <rect x="946" y="38" width="8" height="18" fill="#0d1120" />
      {/* Faint amber door-crack glow on the bulkhead */}
      <rect x="196" y="20" width="3" height="36" fill="var(--accent-amber)" opacity="0.35" />
    </svg>
  );
}
