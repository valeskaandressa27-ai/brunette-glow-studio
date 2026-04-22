import { Gem, UserCheck, Clock, Leaf } from "lucide-react";

const items = [
  {
    icon: UserCheck,
    title: "Atendimento personalizado",
    desc: "Cada coloração é desenhada para sua base, tom de pele e estilo de vida. Nada de fórmulas prontas.",
  },
  {
    icon: Gem,
    title: "Resultado premium",
    desc: "Iluminados naturais, sofisticados e duradouros — um padrão de qualidade reconhecido.",
  },
  {
    icon: Leaf,
    title: "Fios saudáveis",
    desc: "Protocolos exclusivos de proteção e tratamento durante e após a coloração.",
  },
  {
    icon: Clock,
    title: "Agenda exclusiva",
    desc: "Atendemos poucas clientes por dia para garantir foco total e experiência sem pressa.",
  },
];

export const Differentials = () => (
  <section className="bg-espresso py-24 lg:py-36 text-primary-foreground">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
          Por que nos escolher
        </span>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">
          Uma experiência que vai{" "}
          <em className="text-gold not-italic">muito além</em> do salão.
        </h2>
      </div>

      <div className="mt-16 grid gap-px bg-primary-foreground/10 md:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <div
            key={it.title}
            className="group bg-espresso p-10 transition hover:bg-espresso/60"
          >
            <it.icon className="h-8 w-8 text-gold transition-transform group-hover:scale-110" strokeWidth={1.4} />
            <h3 className="mt-6 font-display text-2xl">{it.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/70">
              {it.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);