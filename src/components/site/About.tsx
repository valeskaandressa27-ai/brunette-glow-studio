import portrait from "@/assets/cacau-iluminado.jpeg";
import { Award, Sparkles, Heart } from "lucide-react";

export const About = () => (
  <section id="sobre" className="relative bg-gradient-warm py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-4 -top-4 h-full w-full border border-gold/40" />
          <img
            src={portrait}
            alt="Profissional especialista em morenas iluminadas"
            className="relative h-[600px] w-full object-cover shadow-luxe"
            loading="lazy"
          />
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
            Sobre o studio
          </span>
          <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl text-balance">
            Mais de uma década dedicada a{" "}
            <em className="text-gold not-italic">iluminar morenas</em>.
          </h2>
          <p className="mt-8 text-base leading-relaxed text-muted-foreground">
            Especialista em coloração e iluminados para cabelos castanhos, com
            formações internacionais em técnicas de balayage, mechas e correção
            de cor. Cada cliente recebe um plano de coloração único, pensado
            para sua base, estilo de vida e personalidade.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Mentora de outras coloristas, referência em transformações naturais
            e brilhosas, sempre com foco absoluto na saúde dos fios.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              { icon: Award, label: "Especialista certificada" },
              { icon: Sparkles, label: "Técnicas autorais" },
              { icon: Heart, label: "Saúde dos fios em 1º" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center border border-gold/50 text-gold">
                  <item.icon className="h-5 w-5" />
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-foreground">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);