import alfajor from "@/assets/cacau-alfajor.jpeg";
import iluminado from "@/assets/cacau-iluminado.jpeg";
import duo from "@/assets/cacau-duo.jpeg";
import light from "@/assets/cacau-light.jpeg";
import hot from "@/assets/cacau-hot.jpeg";
import hero from "@/assets/hero-brunette.jpeg";

const items = [
  { img: hero, label: "Brilho intenso", span: "row-span-2" },
  { img: iluminado, label: "Iluminado sutil" },
  { img: duo, label: "Morena viva" },
  { img: alfajor, label: "Tons alfajor" },
  { img: hot, label: "Acobreado", span: "row-span-2" },
  { img: light, label: "Loiro elegante" },
];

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

      <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {items.map((it, i) => (
          <figure
            key={i}
            className={`group relative overflow-hidden ${it.span ?? ""}`}
          >
            <img
              src={it.img}
              alt={it.label}
              className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-90" />
            <figcaption className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
              <span className="text-gold">·</span> {it.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);