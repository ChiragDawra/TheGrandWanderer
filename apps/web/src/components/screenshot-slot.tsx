/**
 * Reserved frame for real project screenshots (§5 content from Chirag).
 * Deliberately an empty designed panel — we never fabricate screenshots.
 */
export function ScreenshotSlot({
  title,
  note = "Screenshot slot — real capture comes from §5",
  className = "",
}: {
  title: string;
  note?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${title} — screenshot placeholder`}
      className={`border-line bg-elevated relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-lg border ${className}`}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 0%, rgba(31, 41, 55, 0.55) 0%, transparent 65%)",
        }}
      />
      <span aria-hidden className="font-display text-ink-muted/40 text-6xl font-semibold">
        {title.charAt(0)}
      </span>
      <span className="text-ink-muted absolute bottom-3 left-1/2 w-max max-w-[90%] -translate-x-1/2 text-xs tracking-wide">
        [{note}]
      </span>
    </div>
  );
}
