import Link from "next/link";

const navLinks = [
  { hash: "#about", label: "About" },
  { hash: "#expertise", label: "Expertise" },
  { hash: "#work", label: "Work" },
  { hash: "#contact", label: "Contact" },
];

/**
 * fromSubroute: on pages other than "/", anchor links must route back to the
 * homepage ("/#about") instead of pointing at hashes that don't exist locally.
 */
export function SiteHeader({ fromSubroute = false }: { fromSubroute?: boolean }) {
  const href = (hash: string) => (fromSubroute ? `/${hash}` : hash);

  return (
    <header
      data-site-header
      className="border-line/60 bg-base/70 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8">
        <Link href="/" className="font-display text-ink text-lg font-medium tracking-tight">
          Chirag Dawra
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.hash}>
                <a
                  href={href(link.hash)}
                  className="text-ink-muted hover:text-ink text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {/* Ghost style on purpose — the hero CTA owns this viewport's amber (§3.2). */}
          <a
            href={href("#contact")}
            className="border-line text-ink hover:border-accent hover:text-accent rounded-full border px-4 py-1.5 text-sm transition-colors duration-200"
          >
            Start a project
          </a>
        </nav>
      </div>
    </header>
  );
}
