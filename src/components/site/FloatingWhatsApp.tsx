import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export const FloatingWhatsApp = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar no WhatsApp"
    className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 text-white shadow-luxe transition-transform hover:scale-105 animate-pulse-gold"
  >
    <MessageCircle className="h-6 w-6" strokeWidth={2.2} />
    <span className="hidden sm:inline text-sm font-medium tracking-wide">
      Agendar pelo WhatsApp
    </span>
  </a>
);