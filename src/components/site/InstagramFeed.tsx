import feedVideo from "@/assets/feed-video.mp4";
import { Instagram } from "lucide-react";
import { INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/social";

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

      <div className="mt-12 flex justify-center">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative w-full max-w-5xl overflow-hidden"
        >
          <video
            src={feedVideo}
            className="h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
            autoPlay
            muted
            loop
            playsInline
          />
        </a>
      </div>
    </div>
  </section>
);