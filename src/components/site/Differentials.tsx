import { Gift, HeartHandshake, BadgePercent, CreditCard, Sparkles } from "lucide-react";

const items = [
  {
    icon: HeartHandshake,
    title: "Indicação premiada",
    desc: "Indicou 5 amigas que realizaram procedimento? Você recebe 50% OFF para viver uma nova experiência.",
  },
  {
    icon: Sparkles,
    title: "Cartão fidelidade",
    desc: "No 11º procedimento, você ganha um serviço gratuito como reconhecimento pela sua recorrência.",
  },
  {
    icon: BadgePercent,
    title: "Mês de aniversário",
    desc: "Clientes aniversariantes contam com condição especial para celebrar se cuidando.",
  },
  {
    icon: Gift,
    title: "Gift cards",
    desc: "Presenteie alguém com uma experiência Cacau Essence em formato elegante e personalizado.",
  },
  {
    icon: CreditCard,
    title: "Cashback premium",
    desc: "Compras acima de R$ 3.000 geram cashback para novas experiências no studio.",
  },
];

export const Differentials = () => (
  <section className="bg-espresso py-24 lg:py-36 text-primary-foreground">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold">
          Experiência do cliente
        </span>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl">
          Benefícios para quem escolhe viver a beleza como ritual.
        </h2>
      </div>

      <div className="mt-16 grid gap-px bg-primary-foreground/10 md:grid-cols-2 lg:grid-cols-5">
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