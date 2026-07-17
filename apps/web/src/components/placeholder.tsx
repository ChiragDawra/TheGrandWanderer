/**
 * Wraps copy that must come from Chirag (§5 of the master plan).
 * Renders with a dashed amber underline so unwritten content is
 * unmistakable in every review screenshot. Remove wrapper as real
 * copy lands — grep for data-placeholder to find stragglers.
 */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span
      data-placeholder
      title="Placeholder copy — real content comes from §5 of the master plan"
      className="decoration-accent-dim/50 underline decoration-dashed decoration-1 underline-offset-4"
    >
      {children}
    </span>
  );
}
