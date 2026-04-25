import hero from "@/assets/hero-brunette.jpeg";

export const Gallery = () => (
  <section id="galeria" className="bg-secondary/40 py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
            Antes & depois reais
          </span>
          <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl">
            Transformações que falam por si.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Cada cliente é única. Cada resultado é desenhado à mão, fio a fio,
          para revelar a versão mais luminosa de você.
        </p>
      </div>

      <div className="mt-16 flex justify-center">
        <figure className="group relative w-full max-w-3xl overflow-hidden">
          <img
            src={hero}
            alt="Brilho intenso"
            className="mx-auto h-auto w-full object-contain transition-transform duration-[1200ms] group-hover:scale-105"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
          <figcaption className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
            <span className="text-gold">·</span> Brilho intenso
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);