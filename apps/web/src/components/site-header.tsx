import Link from "next/link";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header data-site-header className="border-line/60 bg-base/70 fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-8">
        <Link href="/" className="font-display text-ink text-lg font-medium tracking-tight">
          Chirag Dawra
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-ink-muted hover:text-ink text-sm transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {/* Ghost style on purpose — the hero CTA owns this viewport's amber (§3.2). */}
          <a
            href="#contact"
            className="border-line text-ink hover:border-accent hover:text-accent rounded-full border px-4 py-1.5 text-sm transition-colors duration-200"
          >
            Start a project
          </a>
        </nav>
      </div>
    </header>
  );
}
