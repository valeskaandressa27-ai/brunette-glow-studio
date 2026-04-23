import { Laptop, Users } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const courses = [
  {
    icon: Laptop,
    title: "Curso Online",
    subtitle: "Técnica Cacau Iluminado",
    desc: "Aprenda a construir iluminados naturais, de baixa manutenção e com posicionamento premium para atender morenas com segurança e estratégia.",
    message: "Oi! Vim pelo site 😊 Tenho interesse nos cursos. Pode me explicar como funciona o curso online e os presenciais?",
  },
  {
    icon: Users,
    title: "Cursos Presenciais e VIP",
    subtitle: "Mentoria prática e direcionada",
    desc: "Treinamentos para profissionais que desejam dominar diagnóstico, execução, finalização e venda de serviços de iluminação premium.",
    message: "Oi! Vim pelo site 😊 Tenho interesse nos cursos. Pode me explicar como funciona o curso online e os presenciais?",
  },
];

export const Courses = () => (
  <section id="cursos" className="bg-espresso py-24 text-primary-foreground lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="max-w-3xl">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold">Para profissionais</span>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl text-balance">
          Cursos para dominar a técnica e vender com método.
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/70">
          Cursos criados para transformar técnica em posicionamento, resultado e autoridade no atendimento de morenas iluminadas.
        </p>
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
              <a
                href={whatsappLink(course.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 border border-gold px-6 py-3 text-xs uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-gold hover:text-espresso"
              >
                Quero saber mais <span>→</span>
              </a>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);