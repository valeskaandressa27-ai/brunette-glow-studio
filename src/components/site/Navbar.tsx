import { whatsappLink } from "@/lib/whatsapp";

const links = [
  { label: "Clientes", href: "#cacau-essence" },
  { label: "Profissionais", href: "#cursos" },
  { label: "Serviços", href: "#menu-servicos" },
  { label: "Sobre", href: "#sobre" },
];

export const Navbar = () => (
  <header className="absolute top-0 left-0 right-0 z-30">
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">
      <a href="#" className="font-display text-xl tracking-[0.25em] text-primary-foreground">
        CACAU<span className="text-gold"> · </span>ESSENCE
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
        href={whatsappLink("Oi! Vim pelo site 😊 Gostaria de agendar um horário e saber a disponibilidade.")}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:inline-block border border-gold/70 px-5 py-2.5 text-[11px] uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-gold hover:text-espresso"
      >
        Quero agendar
      </a>
    </nav>
  </header>
);