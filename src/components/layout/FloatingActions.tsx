
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";

export default function FloatingActions() {
  const msg = encodeURIComponent(
    "Hello, I'm interested in your plots in Nagpur. Please share details."
  );

  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-2.5 sm:bottom-5 sm:right-5 sm:gap-3">
      <a
        href={`https://wa.me/${site.whatsapp}?text=${msg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-5 w-5 sm:h-[26px] sm:w-[26px]" />
      </a>

      <a
        href={site.phoneHref}
        aria-label="Call us"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white shadow-lg transition hover:scale-105 sm:h-14 sm:w-14"
      >
        <Phone className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
    </div>
  );
}
