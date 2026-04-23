import { whatsappLink } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";
import hero from "@/assets/hero-brunette.jpeg";

export const FinalCTA = () => (
  <section className="relative overflow-hidden bg-espresso py-28 lg:py-40 text-primary-foreground">
    <img
      src={hero}
      alt=""
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover opacity-25"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-espresso/90 via-espresso/85 to-espresso" />
    <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-12">
      <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-gold">
        <span className="h-px w-10 bg-gold" />
        Vagas limitadas na agenda
        <span className="h-px w-10 bg-gold" />
      </span>
      <h2 className="mt-8 font-display text-4xl leading-tight sm:text-6xl text-balance">
        Sua próxima versão{" "}
        <em className="text-gold not-italic">mais luminosa</em>{" "}
        está a uma mensagem.
      </h2>
      <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-primary-foreground/75">
        Recebemos um número limitado de clientes por semana para garantir uma
        experiência exclusiva. Garanta seu horário hoje.
      </p>
      <a
        href={whatsappLink("Oi! Vim pelo site 😊 Quero agendar agora pelo WhatsApp e saber a disponibilidade.")}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-12 inline-flex items-center gap-3 bg-gold px-10 py-5 text-sm uppercase tracking-[0.25em] text-espresso shadow-gold transition hover:bg-gold-light"
      >
        <MessageCircle className="h-5 w-5" />
        Agendar agora pelo WhatsApp
      </a>
      <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-primary-foreground/50">
        Resposta em até 1h em horário comercial
      </p>
    </div>
  </section>
);