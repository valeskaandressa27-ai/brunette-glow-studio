import { Laptop, Users } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const courseMessage =
  "Oi! Vim pelo site 😊 Tenho interesse em Curso Cacau Iluminado e gostaria de mais informações. (vi que é 12x de R$22,75 ou R$220 à vista)";

const vipCourseMessage =
  "Oi! Vim pelo site 😊 Tenho interesse em Curso presencial/VIP e gostaria de agendar pelo WhatsApp.";

const courses = [
  {
    icon: Laptop,
    title: "Curso online",
    subtitle: "Técnica Cacau Iluminado",
    desc: "Aprenda a técnica que entrega iluminação natural, baixa manutenção e alto valor no atendimento.",
    investment: "12x de R$22,75 ou R$220 à vista",
    cta: "Quero garantir minha vaga",
    message: courseMessage,
  },
  {
    icon: Users,
    title: "Curso presencial/VIP",
    subtitle: "Mentoria prática e direcionada",
    desc: "Técnica exclusiva ideal para profissionais que querem se destacar e aumentar o valor dos seus serviços.",
    cta: "Agendar pelo WhatsApp",
    message: vipCourseMessage,
  },
];

export const Courses = () => (
  <section id="cursos" className="bg-espresso py-24 text-primary-foreground lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="max-w-3xl">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold">Para profissionais · Vagas limitadas</span>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl text-balance">
          Curso Cacau Iluminado
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/70">
          Aprenda a técnica que entrega iluminação natural, baixa manutenção e alto valor no atendimento.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="border border-primary-foreground/10 bg-primary-foreground/[0.03] p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Para quem é</p>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
            Para profissionais que querem se destacar no mercado e aumentar o valor dos seus serviços.
          </p>
        </div>
        <div className="border border-primary-foreground/10 bg-primary-foreground/[0.03] p-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold">O que você vai aprender</p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-primary-foreground/70">
            <li>✔ Técnicas de iluminação natural</li>
            <li>✔ Combinação de tons</li>
            <li>✔ Fidelização de clientes</li>
            <li>✔ Posicionamento profissional</li>
          </ul>
        </div>
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {courses.map((course) => {
          const Icon = course.icon;
          return (
            <article key={course.title} className="border border-primary-foreground/10 bg-primary-foreground/[0.03] p-8 transition hover:border-gold/50 lg:p-10">
              <Icon className="h-8 w-8 text-gold" strokeWidth={1.3} />
              <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-gold">{course.subtitle}</p>
              <h3 className="mt-3 font-display text-3xl">{course.title}</h3>
              <p className="mt-5 text-sm leading-relaxed text-primary-foreground/70">{course.desc}</p>
              {course.investment && (
                <p className="mt-5 font-display text-2xl text-gold">{course.investment}</p>
              )}
              <a
                href={whatsappLink(course.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 border border-gold px-6 py-3 text-xs uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-gold hover:text-espresso"
              >
                {course.cta} <span>→</span>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);