import alfajor from "@/assets/cacau-alfajor.jpeg";
import iluminado from "@/assets/cacau-iluminado.jpeg";
import duo from "@/assets/cacau-duo.jpeg";
import light from "@/assets/cacau-light.jpeg";
import hot from "@/assets/cacau-hot.jpeg";
import hero from "@/assets/hero-brunette.jpeg";
import { Instagram } from "lucide-react";
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/social";

const feed = [hero, iluminado, alfajor, duo, hot, light];

export const InstagramFeed = () => (
  <section className="bg-secondary/40 py-24 lg:py-32">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
            {INSTAGRAM_HANDLE}
          </span>
          <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl">
            Acompanhe nosso dia a dia.
          </h2>
        </div>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 border border-foreground px-6 py-3 text-xs uppercase tracking-[0.25em] text-foreground transition hover:bg-foreground hover:text-background"
        >
          <Instagram className="h-4 w-4" />
          Seguir no Instagram
        </a>
      </div>

      <div className="mt-12 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-4">
        {feed.map((img, i) => (
          <a
            key={i}
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden"
          >
            <img
              src={img}
              alt={`Post ${i + 1}`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-espresso/0 transition group-hover:bg-espresso/70">
              <Instagram className="h-6 w-6 text-primary-foreground opacity-0 transition group-hover:opacity-100" />
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);