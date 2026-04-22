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
    tagline: "Iluminado sutil · ideal para iniciantes",
    desc: "Técnica feita exclusivamente com coloração, perfeita para um brilho discreto. Mínima agressão, máxima saúde dos fios.",
  },
  {
    name: "Cacau Duo",
    img: duo,
    tagline: "Para morenas que querem manter a essência",
    desc: "Combinação harmoniosa de descolorante e coloração, sempre focada na saúde dos fios. Realça sua beleza natural sem perder identidade.",
  },
  {
    name: "Cacau Alfajor",
    img: alfajor,
    tagline: "Pontas iluminadas em tons dourados",
    desc: "Destaca pontas e contornos com nuances douradas. Cabelo iluminado, sofisticado e em perfeita harmonia entre mel e dourado.",
  },
  {
    name: "Cacau Hot",
    img: hot,
    tagline: "Acobreado com personalidade",
    desc: "Para quem ama um cabelo que chama atenção. Tons acobreados intensos com manutenção exclusiva para preservar brilho e cor.",
  },
  {
    name: "Cacau Light",
    img: light,
    tagline: "Loiros dourados para bases 6 e 7",
    desc: "Combinação elegante de tons dourados e loiros. Raiz natural preservada para crescimento uniforme e degradê impecável.",
  },
];

export const Services = () => (
  <section id="servicos" className="relative bg-background py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
          Assinatura da casa
        </span>
        <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl">
          Coleção <em className="text-gold not-italic">Cacau</em>
        </h2>
        <div className="gold-divider mx-auto mt-6 h-px w-24" />
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          Cinco assinaturas exclusivas, cada uma desenhada para um tipo de morena.
          Resultado personalizado, fios saudáveis e brilho que dura.
        </p>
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
                href={whatsappLink(`Oi! Quero saber mais sobre o ${s.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground transition hover:text-gold"
              >
                Quero esse resultado <span className="text-gold">→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);