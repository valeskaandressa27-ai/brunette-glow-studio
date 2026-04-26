import showcase1 from "@/assets/showcase-1.jpeg";
import showcase2 from "@/assets/showcase-2.jpeg";
import showcase3 from "@/assets/showcase-3.jpeg";
import showcase4 from "@/assets/showcase-4.jpeg";

const reels = [
  { src: showcase1, label: "Reflexos acobreados" },
  { src: showcase2, label: "Morena iluminada" },
  { src: showcase3, label: "Mel & dourado" },
  { src: showcase4, label: "Movimento em ondas" },
];

const Reel = ({ src, label }: { src: string; label: string }) => (
  <figure className="group relative overflow-hidden bg-espresso shadow-luxe">
    <img
      src={src}
      alt={`${label} — resultado Cacau Essence`}
      loading="lazy"
      className="aspect-[9/16] h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
    />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
    <figcaption className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
      <span className="text-gold">·</span> {label}
    </figcaption>
  </figure>
);

export const VideoShowcase = () => (
  <section className="bg-background py-24 lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
          Em movimento
        </span>
        <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl text-balance">
          Brilho que se vê em{" "}
          <em className="text-gold not-italic">cada movimento</em>.
        </h2>
        <div className="gold-divider mx-auto mt-6 h-px w-24" />
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          Texturas, reflexos e fios saudáveis — capturados ao vivo no studio.
        </p>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reels.map((v) => (
          <Reel key={v.src} {...v} />
        ))}
      </div>
    </div>
  </section>
);