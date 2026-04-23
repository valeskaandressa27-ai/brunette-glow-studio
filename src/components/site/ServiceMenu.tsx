import { Scissors, Palette, Wind, Droplets, Sparkles } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const serviceMessage = (service: string) =>
  `Oi! Vim pelo site 😊 Tenho interesse em ${service} e gostaria de mais informações e horários.`;

const categories = [
  { icon: Scissors, title: "Cortes e Combos", items: ["Corte: R$ 280", "Corte + hidratação + escova: R$ 330", "Corte + hidratação + escova + babyliss: R$ 380", "Tratamento + corte + escova: R$ 599"].map((label) => ({ label, message: serviceMessage(label.split(":")[0]) })) },
  { icon: Palette, title: "Pigmentação", items: [{ label: "Tradicional: a partir de R$ 350", message: serviceMessage("Pigmentação Tradicional") }, { label: "Glow: a partir de R$ 450", message: serviceMessage("Pigmentação Glow") }] },
  { icon: Wind, title: "Escova e Assinaturas", items: ["Escova: a partir de R$ 80", "Escova + babyliss: a partir de R$ 160", "Assinatura escova: a partir de R$ 200", "Assinatura escova + babyliss: R$ 400"].map((label) => ({ label, message: serviceMessage(label.split(":")[0]) })) },
  { icon: Droplets, title: "Hidratação", items: [{ label: "A partir de R$ 80", message: serviceMessage("Hidratação") }, { label: "Valor definido conforme comprimento, volume e necessidade do cabelo.", message: serviceMessage("Hidratação com diagnóstico personalizado") }] },
  { icon: Sparkles, title: "Tratamentos", items: [{ label: "Sessão: a partir de R$ 350", message: serviceMessage("Sessão de tratamento capilar") }, { label: "Pacote: a partir de R$ 300 por sessão", message: serviceMessage("Pacote de tratamento capilar") }, { label: "Indicação definida após diagnóstico capilar para escolher o protocolo ideal.", message: serviceMessage("Diagnóstico capilar") }] },
];

export const ServiceMenu = () => (
  <section id="menu-servicos" className="bg-cream py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">Serviços</span>
        <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl text-balance">
          Menu organizado para escolher com clareza.
        </h2>
        <div className="gold-divider mx-auto mt-6 h-px w-24" />
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <article key={category.title} className="border border-gold/10 bg-background p-8 shadow-soft transition hover:border-gold/40 hover:shadow-luxe">
              <Icon className="h-7 w-7 text-gold" strokeWidth={1.3} />
              <h3 className="mt-6 font-display text-2xl text-foreground">{category.title}</h3>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {category.items.map((item) => (
                  <li key={item.label}>
                    <a href={whatsappLink(item.message)} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href={whatsappLink(`Oi! Vim pelo site 😊 Tenho interesse em ${category.title} e gostaria de mais informações e horários.`)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground transition hover:text-gold">
                Agendar agora <span className="text-gold">→</span>
              </a>
            </article>
          );
        })}
      </div>

      <div className="mt-14 text-center">
        <a href={whatsappLink("Oi! Vim pelo site 😊 Tenho interesse nos serviços e gostaria de escolher a melhor opção para meu cabelo.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-espresso shadow-gold transition hover:bg-gold-light">
          Falar no WhatsApp <span>→</span>
        </a>
      </div>
    </div>
  </section>
);