import { buildWhatsAppLink, defaultWhatsAppMessage } from "../data/content";
import { WhatsAppIcon } from "./Icons";

/** Round WhatsApp button pinned to the bottom-right corner of the screen. */
export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppLink(defaultWhatsAppMessage)}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-night/35 transition duration-300 hover:scale-110 hover:bg-ink md:bottom-6 md:right-8"
    >
      <WhatsAppIcon className="h-[26px] w-[26px]" />
    </a>
  );
}
