import { reviews } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Reviews() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeading eyebrow="Customer reviews" title="What customers say" />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <Reveal key={index} delay={index * 100}>
            <figure className="h-full rounded-3xl border border-line bg-white p-7">
              <p className="text-lg tracking-[3px] text-[#F5A524]" aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <blockquote className="mt-3.5 leading-relaxed text-muted">{review.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="h-10 w-10 flex-none rounded-full bg-[#D9E4F7]" aria-hidden="true" />
                <span className="text-sm leading-tight">
                  <strong className="block font-semibold text-ink">{review.name}</strong>
                  <span className="text-muted">{review.location}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
