import { whatsappLink } from "@/lib/whatsapp";
import cacauIluminado from "@/assets/cacau-iluminado.jpeg";
import cacauIluminado2 from "@/assets/cacau-iluminado-2.jpeg";
import morenaAlfajor from "@/assets/morena-alfajor.jpeg";
import morenaAlfajor2 from "@/assets/morena-alfajor-2.jpeg";
import morenaBlend from "@/assets/morena-blend.jpeg";
import morenaBlend2 from "@/assets/morena-blend-2.jpeg";
import morenaBlend3 from "@/assets/morena-blend-3.jpeg";
import beijinho from "@/assets/beijinho.jpeg";
import chocolatePimenta from "@/assets/chocolate-pimenta.jpeg";

const services = [
  {
    name: "Cacau Iluminado",
    tagline: "Naturalidade e baixa manutenção",
    desc: "Busca um visual naturalmente sofisticado com o mínimo de agressão aos fios? Nosso Cacau Iluminado é perfeito para você. Criamos uma iluminação sutil e elegante, desenhada para crescer harmoniosamente, garantindo baixa manutenção e beleza por mais tempo — pode crescer livremente por até 1 ano sem necessidade de retoque.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Cacau Iluminado e gostaria de saber mais detalhes e disponibilidade.",
    image: cacauIluminado,
    gallery: [cacauIluminado2],
    caption:
      "Cacau Iluminado: A técnica sem descolorante que proporciona naturalidade, brilho intenso e sofisticação com mínima agressão aos fios e baixíssima manutenção.",
    galleryCaption:
      "Cacau Iluminado: A técnica ideal para quem busca naturalidade e sofisticação. Uma iluminação sutil que proporciona baixa manutenção, podendo crescer até 1 ano sem necessidade de retoque.",
  },
  {
    name: "Morena Alfajor",
    tagline: "Tons quentes com mescla de técnicas",
    desc: "Para quem ama tons quentes e profundidade. Nossa técnica exclusiva combina descoloração suave e coloração para criar iluminação nos lugares certos, realçando o movimento natural dos fios com sofisticação.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Morena Alfajor. Pode me passar mais informações e horários?",
    image: morenaAlfajor,
    gallery: [morenaAlfajor2],
    caption:
      "O equilíbrio perfeito entre o quente e o natural. Ondas definidas com brilho acetinado e os 'pontos de luz' que realçam o rosto.",
    galleryCaption:
      "Morena Alfajor: A harmonia perfeita entre tons quentes e pontos de luz estratégicos, proporcionando um contraste sofisticado e um brilho intenso para cabelos castanhos.",
  },
  {
    name: "Morena Blend",
    tagline: "Sofisticação em tons frios",
    desc: "A técnica ideal para quem deseja iluminar o visual com discrição e elegância. O Morena Blend utiliza uma dosagem precisa de iluminação para criar um degradê suave que valoriza o rosto sem perder a naturalidade da base escura.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Morena Blend. Pode me passar mais informações e horários?",
    image: morenaBlend,
    gallery: [morenaBlend2, morenaBlend3],
    caption:
      "Morena Blend: A harmonia perfeita entre tons frios e a profundidade do castanho. Uma técnica que proporciona iluminação na dose certa para um resultado sofisticado e equilibrado.",
    galleryCaption:
      "Morena Blend: O equilíbrio perfeito para quem busca iluminação em tons frios. Esta técnica proporciona uma mescla impecável entre a cor natural e os pontos de luz, garantindo um visual de extrema harmonia e sofisticação.",
  },
  {
    name: "Chocolate com Pimenta",
    tagline: "Acobreados e ruivos",
    desc: "Descubra o equilíbrio perfeito entre a profundidade do chocolate e o calor vibrante da pimenta. Este tratamento exclusivo de coloração e nutrição foi desenvolvido para criar um efeito de morena iluminada sofisticado, utilizando tons marrons ricos com reflexos acobreados que trazem luz e movimento aos fios. Além de realçar a cor, o procedimento sela as cutículas, proporcionando um brilho espelhado e uma textura sedosa inigualável.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Chocolate com Pimenta. Pode me explicar manutenção, valores e horários?",
    image: chocolatePimenta,
    caption:
      "Chocolate com Pimenta: profundidade do marrom rico com reflexos acobreados vibrantes — brilho espelhado, movimento e cutículas seladas.",
  },
  {
    name: "Beijinho",
    tagline: "Loiros naturais com mel e dourado",
    desc: "Loiros luminosos e naturais para bases adequadas, com mel, dourado e raiz preservada para crescimento elegante.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Beijinho. Pode me passar mais informações e disponibilidade?",
    image: beijinho,
    caption:
      "O resultado de um loiro dourado perfeito! Mescla suave entre tons de mel e loiro, com vibe praiana e natural — brilho extremo e cutículas seladas mesmo no clareamento.",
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
            className={`group relative flex flex-col overflow-hidden border border-gold/15 bg-card shadow-soft transition hover:border-gold/40 hover:shadow-luxe ${
              s.image ? "md:col-span-2 lg:col-span-2 lg:row-span-2" : ""
            }`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {s.image && (
              <figure className="relative overflow-hidden">
                <img
                  src={s.image}
                  alt={`${s.name} — iluminação Cacau Essence com ondas e pontos de luz`}
                  loading="lazy"
                  className="h-[420px] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105 lg:h-[560px]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/10 to-transparent" />
                <figcaption className="absolute bottom-5 left-5 right-5 text-[11px] italic leading-relaxed text-primary-foreground/90">
                  “{s.caption}”
                </figcaption>
              </figure>
            )}
            <div className="flex flex-1 flex-col p-8">
              <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
                Cacau Essence
              </span>
              <h3 className="mt-3 font-display text-2xl text-foreground">{s.name}</h3>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold">{s.tagline}</p>
              <div className="gold-divider mt-5 h-px w-12" />
              <p className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              {s.gallery && s.gallery.length > 0 && (
                <div className="mt-8 border-t border-gold/15 pt-6">
                  <span className="text-[11px] uppercase tracking-[0.35em] text-gold-dark">
                    Galeria de resultados
                  </span>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {s.gallery.map((src, idx) => (
                      <figure key={idx} className="group/gallery relative overflow-hidden border border-gold/20">
                        <img
                          src={src}
                          alt={`${s.name} — resultado ${idx + 1} com iluminação Cacau Essence`}
                          loading="lazy"
                          className="h-72 w-full object-cover transition-transform duration-[1200ms] group-hover/gallery:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/60 via-espresso/0 to-transparent" />
                      </figure>
                    ))}
                  </div>
                  {s.galleryCaption && (
                    <p className="mt-4 text-[12px] italic leading-relaxed text-muted-foreground">
                      “{s.galleryCaption}”
                    </p>
                  )}
                </div>
              )}
              <a
                href={whatsappLink(s.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground transition hover:text-gold"
              >
                Agendar pelo WhatsApp <span className="text-gold">→</span>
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