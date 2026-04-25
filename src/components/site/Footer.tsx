import { Instagram, MessageCircle, MapPin, Facebook } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { INSTAGRAM_URL, FACEBOOK_URL, INSTAGRAM_HANDLE } from "@/lib/social";

export const Footer = () => (
  <footer className="bg-background border-t border-border py-14">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-3 lg:px-12">
      <div>
        <div className="font-display text-xl tracking-[0.25em] text-foreground">
          CACAU<span className="text-gold"> · </span>ESSENCE
        </div>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Studio especializado em coloração premium para cabelos castanhos.
          Onde sua morena ganha vida.
        </p>
      </div>

      <div className="space-y-3 text-sm text-muted-foreground">
        <div className="text-[11px] uppercase tracking-[0.3em] text-gold-dark">Contato</div>
        <a href={whatsappLink("Oi! Vim pelo site e gostaria de mais informações.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-gold">
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-gold">
          <Instagram className="h-4 w-4" /> Instagram {INSTAGRAM_HANDLE}
        </a>
        <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-gold">
          <Facebook className="h-4 w-4" /> Facebook
        </a>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Lago+Sul+Brasília+DF"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 transition hover:text-gold"
        >
          <MapPin className="h-4 w-4" /> Lago Sul · Brasília · DF
        </a>
      </div>

      <div className="space-y-3 text-sm text-muted-foreground">
        <div className="text-[11px] uppercase tracking-[0.3em] text-gold-dark">Horário</div>
        <div>Terça a sábado · 9h às 19h</div>
        <div>Domingos e segundas · fechado</div>
      </div>
    </div>
    <div className="mx-auto mt-12 max-w-7xl border-t border-border px-6 pt-6 text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground lg:px-12">
      © {new Date().getFullYear()} Cacau Essence · Todos os direitos reservados
    </div>
  </footer>
);