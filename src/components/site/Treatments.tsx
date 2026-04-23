import { Sparkles, Droplets, Leaf, Wind } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const treatments = [
  {
    name: "Infusion Truss",
    icon: Droplets,
    tagline: "Reconstrução premium",
    desc: "Tratamento profundo da Truss que devolve massa e resistência aos fios após processos químicos. Brilho espelhado e toque sedoso.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no tratamento Infusion Truss. Pode me explicar como funciona e disponibilidade?",
  },
  {
    name: "CPR Senscience",
    icon: Sparkles,
    tagline: "Reparação intensiva",
    desc: "Terapia de choque para cabelos sensibilizados. Reestrutura a fibra capilar e restaura a maciez de dentro para fora.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no tratamento CPR Senscience. Pode me passar mais informações e horários?",
  },
  {
    name: "Nourishing Davines",
    icon: Leaf,
    tagline: "Nutrição natural",
    desc: "Linha sustentável italiana que nutre profundamente fios secos. Ingredientes naturais para um cabelo macio, leve e perfumado.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no tratamento Nourishing Davines. Pode me explicar valores e disponibilidade?",
  },
  {
    name: "Detox Brava",
    icon: Wind,
    tagline: "Limpeza profunda",
    desc: "Detox capilar que remove resíduos e prepara os fios para receber cor e tratamento. Couro cabeludo equilibrado e fios renovados.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Detox Brava. Pode me passar mais informações e horários?",
  },
];

export const Treatments = () => (
  <section id="tratamentos" className="relative bg-cream py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
          Tratamentos exclusivos
        </span>
        <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl text-balance">
          Saúde capilar de{" "}
          <em className="text-gold not-italic">alta performance</em>.
        </h2>
        <div className="gold-divider mx-auto mt-6 h-px w-24" />
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          Trabalhamos apenas com marcas premium reconhecidas mundialmente.
          Cada tratamento é selecionado para potencializar o resultado da sua coloração
          e preservar a saúde dos fios.
        </p>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {treatments.map((t) => {
          const Icon = t.icon;
          return (
            <article
              key={t.name}
              className="group relative overflow-hidden border border-gold/10 bg-background p-8 transition hover:border-gold/40 hover:shadow-luxe lg:p-10"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold/30 bg-cream text-gold transition group-hover:bg-gold group-hover:text-primary-foreground">
                  <Icon className="h-6 w-6" strokeWidth={1.2} />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-dark">
                    {t.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-foreground">
                    {t.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {t.desc}
                  </p>
                  <a
                    href={whatsappLink(t.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground transition hover:text-gold"
                  >
                    Quero esse tratamento <span className="text-gold">→</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-16 text-center">
        <a
          href={whatsappLink("Oi! Vim pelo site 😊 Tenho interesse nos tratamentos capilares. Pode me explicar as opções e disponibilidade?")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 border border-gold bg-transparent px-8 py-4 text-xs uppercase tracking-[0.3em] text-foreground transition hover:bg-gold hover:text-primary-foreground"
        >
          Agendar meu tratamento <span>→</span>
        </a>
      </div>
    </div>
  </section>
);