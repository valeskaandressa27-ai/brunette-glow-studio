import { whatsappLink } from "@/lib/whatsapp";

const links = [
  { label: "Transformações", href: "#galeria" },
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "FAQ", href: "#faq" },
];

export const Navbar = () => (
  <header className="absolute top-0 left-0 right-0 z-30">
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
      <a href="#" className="font-display text-xl tracking-[0.25em] text-primary-foreground">
        MORENAS<span className="text-gold"> · </span>ILUMINADAS
      </a>
      <ul className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-primary-foreground/85">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} className="transition hover:text-gold">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-block border border-gold/70 px-5 py-2.5 text-[11px] uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-gold hover:text-espresso"
      >
        Agendar
      </a>
    </nav>
  </header>
);