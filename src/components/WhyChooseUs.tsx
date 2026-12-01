import { reasons } from "../data/content";
import { ShieldIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Dark band with four reasons. The third card is highlighted in brand blue. */
const highlightedReasonIndex = 2;

export default function WhyChooseUs() {
  return (
    <section className="mt-24 bg-night text-white md:mt-28">
      <div className="mx-auto max-w-[1240px] px-5 py-20 md:px-8 md:py-24">
        <SectionHeading eyebrow="Why choose us" title="Built to earn your trust" isLight isCentered />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => {
            const isHighlighted = index === highlightedReasonIndex;
            return (
              <Reveal key={reason.title} delay={index * 100}>
                <div
                  className={`h-full rounded-2xl border border-white/15 p-7 transition-transform duration-300 hover:-translate-y-1 ${
                    isHighlighted ? "bg-brand" : "bg-white/5"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      isHighlighted ? "bg-night text-brand-light" : "bg-brand-light/20 text-brand-light"
                    }`}
                  >
                    <ShieldIcon />
                  </div>
                  <h3 className="mb-2 mt-5 font-heading text-xl font-semibold">{reason.title}</h3>
                  <p className={`text-[15px] leading-relaxed ${isHighlighted ? "text-[#E6EEFF]" : "text-[#C9D4E0]"}`}>
                    {reason.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
