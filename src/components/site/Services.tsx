import alfajor from "@/assets/cacau-alfajor.jpeg";
import iluminado from "@/assets/cacau-iluminado.jpeg";
import duo from "@/assets/cacau-duo.jpeg";
import light from "@/assets/cacau-light.jpeg";
import hot from "@/assets/cacau-hot.jpeg";
import { whatsappLink } from "@/lib/whatsapp";

const services = [
  {
    name: "Cacau Iluminado",
    img: iluminado,
    tagline: "Naturalidade e baixa manutenção",
    desc: "Iluminação feita sem descolorante, ideal para quem deseja brilho sutil, fios preservados e manutenção espaçada.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Iluminado e gostaria de saber mais detalhes e disponibilidade.",
  },
  {
    name: "Morena Alfajor",
    img: duo,
    tagline: "Tons quentes com mescla de técnicas",
    desc: "Método que combina nuances mel, douradas e quentes para um resultado iluminado, elegante e com profundidade.",
    message: "Oi! Vim pelo site 😊 Tenho interesse na técnica Morena Alfajor. Pode me passar mais informações e horários?",
  },
  {
    name: "Morena Blend",
    img: alfajor,
    tagline: "Tons frios e harmonia",
    desc: "Iluminação sofisticada com equilíbrio entre contraste, profundidade e tons frios para morenas que buscam refinamento.",
    message: "Oi! Vim pelo site 😊 Tenho interesse na técnica Morena Blend. Pode me passar mais informações e horários?",
  },
  {
    name: "Chocolate com Pimenta",
    img: hot,
    tagline: "Acobreados e ruivos",
    desc: "Assinatura para quem deseja personalidade, brilho intenso e tons acobreados marcantes, com manutenção mais frequente.",
    message: "Oi! Vim pelo site 😊 Tenho interesse na técnica Chocolate com Pimenta. Pode me explicar manutenção, valores e horários?",
  },
  {
    name: "Beijinho",
    img: light,
    tagline: "Loiros naturais com mel e dourado",
    desc: "Loiros luminosos e naturais para bases adequadas, com mel, dourado e raiz preservada para crescimento elegante.",
    message: "Oi! Vim pelo site 😊 Tenho interesse na técnica Beijinho. Pode me passar mais informações e disponibilidade?",
  },
];

export const Services = () => (
  <section id="cacau-essence" className="relative bg-background py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
          Para clientes
        </span>
        <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl">
          Método <em className="text-gold not-italic">Cacau Essence</em>
        </h2>
        <div className="gold-divider mx-auto mt-6 h-px w-24" />
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          Uma técnica exclusiva desenvolvida para entregar iluminação natural, harmonia nos tons
          e resultados duradouros. Cada atendimento é personalizado, respeitando a estrutura do fio
          e o objetivo de cada cliente.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
        {["Resultado natural", "Baixa manutenção", "Durabilidade de 6 a 12 meses"].map((benefit) => (
          <div key={benefit} className="border border-gold/20 bg-card px-5 py-4 text-center text-xs uppercase tracking-[0.25em] text-foreground shadow-soft">
            ✔ {benefit}
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <a
          href={whatsappLink("Oi! Vim pelo site 😊 Tenho interesse em diagnóstico para o Método Cacau Essence e gostaria de mais informações.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 border border-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-foreground transition hover:bg-gold hover:text-primary-foreground"
        >
          Quero meu diagnóstico <span>→</span>
        </a>
      </div>

      <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <article
            key={s.name}
            className="group relative overflow-hidden bg-card shadow-soft transition hover:shadow-luxe"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={s.img}
                alt={`Resultado ${s.name}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-2xl text-primary-foreground">{s.name}</h3>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{s.tagline}</p>
              </div>
            </div>
            <div className="p-6">
              <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <a
                href={whatsappLink(s.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground transition hover:text-gold"
              >
                Agendar agora <span className="text-gold">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-16 text-center">
        <a
          href={whatsappLink("Oi! Vim pelo site 😊 Tenho interesse no método Cacau Essence e gostaria de agendar uma avaliação.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-espresso shadow-gold transition hover:bg-gold-light"
        >
          Agendar agora <span>→</span>
        </a>
      </div>
    </div>
  </section>
);