import { industries } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Industries() {
  return (
    <section id="industries" className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeading eyebrow="Industries we serve" title="Power and security for every kind of property" />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, index) => (
          <Reveal key={industry.title} delay={index * 100}>
            <article className="group h-full overflow-hidden rounded-2xl border border-line bg-white">
              <div className="overflow-hidden">
                <img
                  src={industry.image}
                  alt={`Solar system installed for ${industry.title.toLowerCase()}`}
                  className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="mb-1.5 font-heading text-lg font-semibold text-ink">{industry.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{industry.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
