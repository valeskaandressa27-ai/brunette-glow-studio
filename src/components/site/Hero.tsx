import heroImg from "@/assets/hero-brunette.jpeg";
import { whatsappLink } from "@/lib/whatsapp";
import { ArrowRight, MessageCircle } from "lucide-react";

export const Hero = () => (
  <section className="relative min-h-screen w-full overflow-hidden bg-espresso">
    <div className="absolute inset-0">
      <img
        src={heroImg}
        alt="Morena com iluminado natural e brilhoso"
        className="h-full w-full object-cover object-center opacity-90"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/55 to-espresso/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-transparent to-espresso/40" />
    </div>

    <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pt-32 pb-20 lg:px-12">
      <div className="max-w-2xl animate-fade-up">
        <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-gold">
          <span className="h-px w-10 bg-gold" />
          Especialista em coloração e iluminação
        </span>
        <h1 className="mt-8 font-display text-5xl leading-[1.05] text-primary-foreground sm:text-6xl lg:text-7xl text-balance">
          Especialista em{" "}
          <em className="not-italic text-gold">Iluminação Natural</em>{" "}
          e Duradoura
        </h1>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
          Resultados que valorizam sua beleza com efeito natural e duração de até 1 ano,
          sem alta manutenção.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href={whatsappLink("Oi! Vim pelo site 😊 Tenho interesse em agendar uma iluminação natural e duradoura e gostaria de mais informações.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-sm uppercase tracking-[0.2em] text-espresso shadow-gold transition hover:bg-gold-light"
          >
            Quero agendar
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={whatsappLink("Oi! Vim pelo site 😊 Tenho interesse em Curso Cacau Iluminado e gostaria de mais informações. (vi que é 12x de R$22,75 ou R$220 à vista)")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-primary-foreground/40 px-8 py-4 text-sm uppercase tracking-[0.2em] text-primary-foreground transition hover:border-gold hover:text-gold"
          >
            <MessageCircle className="h-4 w-4" />
            Quero aprender a técnica
          </a>
        </div>

        <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-primary-foreground/15 pt-8">
          {[
            { n: "+10", l: "Anos de experiência" },
            { n: "6-12", l: "Meses de durabilidade" },
            { n: "100%", l: "Diagnóstico personalizado" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-3xl text-gold">{s.n}</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-primary-foreground/60">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-primary-foreground/50 animate-float">
      role abaixo
    </div>
  </section>
);