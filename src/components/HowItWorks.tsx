import { steps } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeading eyebrow="How it works" title="From first message to a working system" />

      <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={(index % 3) * 100}>
            <li className="flex h-full gap-4 rounded-2xl border border-line bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/10">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-ink font-heading font-bold text-brand-light">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-1.5 font-heading text-lg font-semibold text-ink">{step.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{step.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
