import Image from "next/image";
import { site, whatsappLink } from "@/content/site";

/** Floating WhatsApp button, bottom right on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ${site.name} on ${site.contact.whatsappDisplay}`}
      className="wa-float fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_-8px_rgb(0_0_0/0.45)] md:bottom-7 md:right-7 md:h-16 md:w-16"
    >
      <Image src="/icons/whatsapp.svg" alt="" width={34} height={34} className="h-8 w-8 md:h-9 md:w-9" />
    </a>
  );
}
