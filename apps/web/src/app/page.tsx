import { SiteHeader } from "@/components/site-header";
import { ScrollChoreography } from "@/components/scroll-choreography";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/sections/hero";
import { About } from "@/sections/about";
import { Expertise } from "@/sections/expertise";
import { Work } from "@/sections/work";
import { ContactStub } from "@/sections/contact-stub";

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="bg-accent sr-only left-4 top-4 z-[60] rounded-full px-4 py-2 text-sm font-semibold text-[#0B0F1A] focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>
      <SiteHeader />
      <ScrollChoreography />
      <main id="content">
        <Hero />
        <About />
        <Expertise />
        <Work />
        <ContactStub />
      </main>
      <SiteFooter />
    </>
  );
}
