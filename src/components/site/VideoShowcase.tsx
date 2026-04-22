import { useEffect, useRef } from "react";

const videos = [
  { src: "/videos/transformacao-1.mp4", label: "Movimento e brilho" },
  { src: "/videos/transformacao-2.mp4", label: "Iluminado natural" },
  { src: "/videos/transformacao-3.mp4", label: "Resultado em luz" },
];

const Reel = ({ src, label }: { src: string; label: string }) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="group relative overflow-hidden bg-espresso shadow-luxe">
      <video
        ref={ref}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        className="aspect-[9/16] h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
      <figcaption className="absolute bottom-5 left-5 text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
        <span className="text-gold">·</span> {label}
      </figcaption>
    </figure>
  );
};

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

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <Reel key={v.src} {...v} />
        ))}
      </div>
    </div>
  </section>
);