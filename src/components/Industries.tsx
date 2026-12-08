import { buildWhatsAppLink, industries } from "../data/content";
import { ArrowRightIcon, PropertyIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** One card per property type. Each links to WhatsApp with the property type already typed in. */
export default function Industries() {
  return (
    <section id="industries" className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeading eyebrow="Industries we serve" title="Power and security for every kind of property" />
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        If it needs electricity, we can power it. Here are the places we install most often.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, index) => (
          <Reveal key={industry.title} delay={(index % 4) * 100}>
            <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-brand-light transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <PropertyIcon name={industry.icon} />
              </span>
              <h3 className="mb-2 mt-5 font-heading text-lg font-semibold text-ink">{industry.title}</h3>
              <p className="flex-1 text-[15px] leading-relaxed text-muted">{industry.text}</p>
              <a
                href={buildWhatsAppLink(
                  `Hello Nextra Technologies, I would like a quote for a solar or CCTV system for ${industry.quoteFor}.`,
                )}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-ink"
              >
                Get a quote
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
