import { useState } from "react";
import { faqs } from "../data/content";
import Reveal from "./Reveal";

export default function Faq() {
  // Index of the open question, or null when all are closed. The first starts open.
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  return (
    <section id="faq" className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <Reveal>
        <div className="grid gap-10 rounded-3xl border border-line bg-white p-6 md:p-14 lg:grid-cols-[340px_1fr] lg:gap-14">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-eyebrow">FAQ</p>
            <h2 className="font-heading text-3xl font-bold leading-tight text-ink md:text-4xl">
              Questions customers ask
            </h2>
            <a
              href="#contact"
              className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 font-semibold text-white transition hover:bg-brand"
            >
              Ask us a question
            </a>
          </div>

          <div className="border-t border-line">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => toggleQuestion(index)}
                    aria-expanded={isOpen}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 py-5 text-left font-heading text-base font-semibold text-ink md:text-[17px]"
                  >
                    {faq.question}
                    <span
                      className={`flex-none text-2xl leading-none text-eyebrow transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {/* Animated open and close: the grid row grows from 0 to its natural height. */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-5 leading-relaxed text-muted">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
