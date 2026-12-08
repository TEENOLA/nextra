import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";

type LightboxImage = { image: string; alt: string };

type LightboxProps = {
  images: LightboxImage[];
  startIndex: number;
  onClose: () => void;
};

/** Full-screen photo viewer. Close with the button, Esc, or a click on the dark background. */
export default function Lightbox({ images, startIndex, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const showPrevious = () => setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  const showNext = () => setCurrentIndex((index) => (index + 1) % images.length);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") setCurrentIndex((index) => (index - 1 + images.length) % images.length);
      if (event.key === "ArrowRight") setCurrentIndex((index) => (index + 1) % images.length);
    };

    window.addEventListener("keydown", handleKeyDown);
    // Stop the page behind the viewer from scrolling while it is open.
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [images.length, onClose]);

  const currentImage = images[currentIndex];
  const controlClasses =
    "absolute flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
      className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-night/95 p-4 md:p-10"
    >
      <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Close photo viewer" className={`${controlClasses} right-4 top-4`}>
        <CloseIcon />
      </button>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          showPrevious();
        }}
        aria-label="Previous photo"
        className={`${controlClasses} left-3 top-1/2 -translate-y-1/2 md:left-6`}
      >
        <ChevronLeftIcon />
      </button>

      {/* key makes React replay the fade each time the photo changes */}
      <img
        key={currentImage.image}
        src={currentImage.image}
        alt={currentImage.alt}
        onClick={(event) => event.stopPropagation()}
        className="max-h-full max-w-full animate-fade-in rounded-xl object-contain"
      />

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          showNext();
        }}
        aria-label="Next photo"
        className={`${controlClasses} right-3 top-1/2 -translate-y-1/2 md:right-6`}
      >
        <ChevronRightIcon />
      </button>

      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
        {currentIndex + 1} / {images.length}
      </p>
    </div>
  );
}
