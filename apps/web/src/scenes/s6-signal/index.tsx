import { ContactForm } from "@/components/contact-form";
import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";

const scene = SCENES[6];

/**
 * S6 — The Signal (§4-S6). Gate A skeleton: the full working contact form
 * (all Sprint-5 backend logic reused untouched). Gate D adds the searchlight
 * projection and the credits crawl that doubles as the footer.
 */
export function SceneS6() {
  return (
    <SceneShell scene={scene} className="bg-gradient-to-b from-[var(--dusk-indigo)] to-[var(--ink)]">
      <div
        data-scene-inner
        className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8"
      >
        <div>
          <h2
            id="s6-heading"
            className="font-title text-ink text-3xl tracking-wide uppercase md:text-4xl"
          >
            Send the Signal
          </h2>
          <p className="text-ink-muted mt-6 leading-relaxed">
            <Placeholder>
              Availability line + response-time promise — e.g. replies within 24h. From §9.
            </Placeholder>
          </p>
          <p className="text-ink-muted mt-4 text-sm">
            <Placeholder>Direct email + socials/links. From §9.</Placeholder>
          </p>
        </div>
        <ContactForm />
      </div>
    </SceneShell>
  );
}
