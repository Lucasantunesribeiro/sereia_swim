import { Phone } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_BASE_URL, DEFAULT_MESSAGE } from "@/lib/constants";

export function FloatingWhatsApp() {
  const whatsappUrl = `${WHATSAPP_BASE_URL}${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all hover:scale-110 hover:shadow-xl"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
