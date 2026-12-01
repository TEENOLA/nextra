import { buildWhatsAppLink, solutions } from "../data/content";
import { CheckIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Solutions() {
  return (
    <section id="solutions" className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeading eyebrow="Solutions by scale" title="Choose the system that fits your load" />

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {solutions.map((solution, index) => (
          <Reveal key={solution.name} delay={index * 100}>
            <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 md:p-8">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-eyebrow">{solution.tier}</p>
              <h3 className="mb-1 mt-2 font-heading text-2xl font-bold text-ink">{solution.name}</h3>
              <p className="text-[15px] text-muted">{solution.spec}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-[15px]">
                {solution.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5">
                    <CheckIcon className="h-5 w-5 flex-none text-ink" />
                    {feature}
                  </li>
                ))}
              </ul>

              <p className="mt-7 text-[13px] text-muted">From</p>
              <p className="font-heading text-3xl font-bold text-ink">{solution.price}</p>

              <a
                href={buildWhatsAppLink(`Hello Nextra Technologies, I would like to request the ${solution.name} package.`)}
                className="mt-5 rounded-full bg-brand px-5 py-3.5 text-center text-[15px] font-semibold text-white transition hover:bg-ink"
              >
                Request this package
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
