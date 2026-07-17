import { Placeholder } from "@/components/placeholder";

/** Stub target for CTA anchors. The real form + CRM pipeline is Sprint 5. */
export function ContactStub() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-line scroll-mt-16 border-t">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-8">
        <h2 id="contact-heading" className="font-display text-ink text-3xl font-semibold">
          Contact
        </h2>
        <p className="text-ink-muted mt-4 max-w-xl">
          <Placeholder>
            Contact form lands in Sprint 5. Preferred email and the response-time promise come
            from §5.
          </Placeholder>
        </p>
      </div>
    </section>
  );
}
