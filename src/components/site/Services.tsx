import { whatsappLink } from "@/lib/whatsapp";
import beijinho from "@/assets/beijinho.jpeg";
import cacauIluminado from "@/assets/cacau-iluminado.jpeg";
import morenaBlend from "@/assets/morena-blend.jpeg";
import morenaAlfajor from "@/assets/morena-alfajor.jpeg";
import chocolatePimenta from "@/assets/chocolate-pimenta.jpeg";

type Service = {
  name: string;
  tagline: string;
  desc: string;
  message: string;
  image?: string;
  caption?: string;
  gallery?: string[];
  galleryCaption?: string;
  quoteOnRequest?: boolean;
};

const services: Service[] = [
  {
    name: "Cacau Iluminado",
    tagline: "Naturalidade e Saúde Capilar",
    desc: "Busca um visual naturalmente sofisticado com o máximo de cuidado com os fios? Nosso Cacau Iluminado é o diferencial que você procura: uma iluminação elegante feita totalmente sem descolorante. Disponível em diversos tons para se adaptar perfeitamente ao seu estilo, ele garante um crescimento harmonioso e baixa manutenção — beleza por até 1 ano sem necessidade de retoque.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Cacau Iluminado e gostaria de saber mais detalhes e disponibilidade.",
    image: cacauIluminado,
    caption:
      "Cacau Iluminado: iluminação natural sem descolorante sobre base castanha, com brilho espelhado e movimento natural nas ondas.",
  },
  {
    name: "Morena Alfajor",
    tagline: "Tons quentes com mescla de técnicas",
    desc: "Para quem ama tons quentes e profundidade. Nossa técnica exclusiva combina descoloração suave e coloração para criar iluminação nos lugares certos, realçando o movimento natural dos fios com sofisticação.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Morena Alfajor. Pode me passar mais informações e horários?",
    image: morenaAlfajor,
    caption:
      "Morena Alfajor: tons quentes de caramelo e mel sobre base castanha, com ondas marcadas e brilho intenso que realça o movimento.",
  },
  {
    name: "Morena Blend",
    tagline: "Sofisticação em tons frios",
    desc: "A técnica ideal para quem deseja iluminar o visual com discrição e elegância. O Morena Blend utiliza uma dosagem precisa de iluminação para criar um degradê suave que valoriza o rosto sem perder a naturalidade da base escura.",
    message: "Oi! Vim pelo site 😊 Tenho interesse no Cacau Essence — Morena Blend. Pode me passar mais informações e horários?",
    image: morenaBlend,
    caption:
      "Morena Blend: mescla impecável entre castanho profundo e pontos de luz suaves, com ondas movimentadas e brilho acetinado.",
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
              <div className="mt-6 border-t border-gold/20 pt-5">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-dark">
                  Investimento
                </span>
                {s.quoteOnRequest ? (
                  <p className="mt-2 font-display text-xl text-foreground">
                    <span className="text-gold">Valor sob consulta</span>
                  </p>
                ) : (
                  <>
                    <p className="mt-2 font-display text-xl text-foreground">
                      A partir de <span className="text-gold">R$ 1.500</span>
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      ou 4x de R$ 375,00
                    </p>
                  </>
                )}
              </div>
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
                {s.quoteOnRequest ? "Solicitar Orçamento" : "Agendar pelo WhatsApp"} <span className="text-gold">→</span>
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