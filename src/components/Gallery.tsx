import { useState } from "react";
import { gallery } from "../data/content";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Photo wall of completed work. Click a photo to view it full size. */
export default function Gallery() {
  // Index of the photo open in the viewer, or null when it is closed.
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="gallery" className="mx-auto max-w-[1240px] px-5 pt-24 md:px-8 md:pt-28">
      <SectionHeading eyebrow="Our work" title="Systems we have installed" />

      {/* CSS columns lay photos out in a tidy staggered grid, whatever their shape. */}
      <div className="mt-12 columns-2 gap-4 md:columns-3 md:gap-5 lg:columns-4">
        {gallery.map((photo, index) => (
          <Reveal key={photo.image} delay={(index % 4) * 80} className="mb-4 break-inside-avoid md:mb-5">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`View photo: ${photo.alt}`}
              className="group block w-full overflow-hidden rounded-2xl border border-line bg-white"
            >
              <img
                src={photo.image}
                alt={photo.alt}
                loading="lazy"
                className="w-full transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          </Reveal>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox images={gallery} startIndex={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
