import { ContactForm } from "@/components/contact-form";
import { Placeholder } from "@/components/placeholder";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-line scroll-mt-16 border-t"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-28 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8">
        <div data-reveal className="md:sticky md:top-28 md:self-start">
          <p className="text-ink-muted text-sm font-medium tracking-[0.2em] uppercase">
            04 — Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-ink mt-4 text-4xl font-semibold tracking-tight"
          >
            Start a project
          </h2>
          <p className="text-ink-muted mt-6 leading-relaxed">
            <Placeholder>
              Availability line + response-time promise — e.g. replies within 24h. From §5.
            </Placeholder>
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
