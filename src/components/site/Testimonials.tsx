import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marina Costa",
    role: "Cliente há 3 anos",
    text: "Nunca me senti tão bonita. O cuidado, a técnica, o resultado — tudo é impecável. Me sinto outra mulher cada vez que saio do salão.",
    initial: "M",
  },
  {
    name: "Beatriz Almeida",
    role: "Cliente desde 2022",
    text: "Demorei anos para encontrar alguém que respeitasse meu cabelo de morena. O resultado é natural, brilhoso e dura muito. Recomendo de olhos fechados.",
    initial: "B",
  },
  {
    name: "Letícia Ferreira",
    role: "Cliente há 2 anos",
    text: "É uma experiência completa. O ambiente, o atendimento e o resultado são de outro nível. Me sinto cuidada do começo ao fim.",
    initial: "L",
  },
];

export const Testimonials = () => (
  <section className="bg-background py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
          Quem já viveu
        </span>
        <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl">
          Histórias de quem se{" "}
          <em className="text-gold not-italic">redescobriu</em>.
        </h2>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-3">
        {testimonials.map((t) => (
          <blockquote
            key={t.name}
            className="relative bg-card p-8 shadow-soft transition hover:shadow-luxe"
          >
            <div className="flex gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-6 font-display text-xl leading-relaxed text-foreground">
              "{t.text}"
            </p>
            <footer className="mt-8 flex items-center gap-4 border-t border-border pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-gold font-display text-lg text-espresso">
                {t.initial}
              </div>
              <div>
                <div className="text-sm font-medium text-foreground">{t.name}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t.role}
                </div>
              </div>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  </section>
);