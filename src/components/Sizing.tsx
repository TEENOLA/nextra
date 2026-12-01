import { buildWhatsAppLink, sizing } from "../data/content";
import Reveal from "./Reveal";

/** Blue band explaining how sizing works, with one example recommendation card. */
export default function Sizing() {
  return (
    <section id="sizing" className="mt-24 bg-ink text-white md:mt-28">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-light">System sizing</p>
          <h2 className="font-heading text-3xl font-bold leading-tight md:text-[40px]">{sizing.heading}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#C9D4E0]">{sizing.text}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppLink("Hello Nextra Technologies, please help me size a system.")}
              className="rounded-full bg-brand px-7 py-3.5 text-center font-semibold text-white transition hover:bg-white hover:text-ink"
            >
              Ask on WhatsApp
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-white/60 px-7 py-3 text-center font-semibold text-white transition hover:bg-white hover:text-ink"
            >
              Send the form
            </a>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-3xl bg-white p-7 text-[#14202E] md:p-8">
            <p className="text-[13px] font-semibold uppercase tracking-wider text-eyebrow">Example recommendation</p>
            <p className="mt-2 font-heading text-2xl font-bold text-ink">{sizing.example.title}</p>

            <dl className="mt-5 grid grid-cols-3 gap-3">
              {sizing.example.details.map((detail) => (
                <div key={detail.label} className="rounded-xl bg-mist p-3.5">
                  <dt className="text-xs text-muted">{detail.label}</dt>
                  <dd className="mt-1 font-semibold text-ink">{detail.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex items-baseline justify-between border-t border-line pt-4">
              <span className="text-sm text-muted">Estimated price</span>
              <span className="font-heading text-2xl font-bold text-ink">{sizing.example.price}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
