import { about, buildWhatsAppLink, defaultWhatsAppMessage } from "../data/content";
import { CheckIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-[72px]">
        {/* Two overlapping photos with a caption card */}
        <Reveal>
          <div className="relative h-[380px] md:h-[520px]">
            <img
              src={about.mainImage}
              alt="Solar inverter and battery installed on a wall"
              className="absolute left-0 top-0 h-[270px] w-[68%] rounded-2xl border border-line object-cover md:h-[380px] md:w-[66%]"
            />
            <img
              src={about.secondImage}
              alt="Wall-mounted inverter with battery cabinet below"
              className="absolute bottom-0 right-0 h-[210px] w-[58%] rounded-2xl border-[6px] border-mist object-cover md:h-[300px]"
            />
            <p className="absolute bottom-3 left-3 w-40 rounded-xl bg-ink p-3 text-xs leading-snug text-white md:bottom-6 md:left-6 md:w-56 md:p-5 md:text-sm">
              {about.promise}
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <SectionHeading eyebrow="About Nextra" title={about.heading} />
          <p className="mt-5 text-lg leading-relaxed text-muted">{about.story}</p>

          <ul className="mt-7 flex flex-col gap-5">
            {about.points.map((point) => (
              <li key={point.title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-ink text-brand-light">
                  <CheckIcon />
                </span>
                <div>
                  <p className="font-heading font-semibold text-ink">{point.title}</p>
                  <p className="mt-0.5 text-[15px] leading-snug text-muted">{point.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="rounded-full bg-ink px-7 py-3.5 text-center font-semibold text-white transition hover:bg-brand"
            >
              Contact us
            </a>
            <a
              href={buildWhatsAppLink(defaultWhatsAppMessage)}
              className="rounded-full border-2 border-ink px-7 py-3 text-center font-semibold text-ink transition hover:bg-ink hover:text-white"
            >
              Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
