import { Laptop, Users } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const KIWIFY_CHECKOUT_URL = "https://pay.kiwify.com.br/btaihDh";

const vipCourseMessage =
  "Oi! Vim pelo site 😊 Tenho interesse em Curso presencial/VIP e gostaria de agendar pelo WhatsApp.";

const courses = [
  {
    icon: Laptop,
    title: "Curso online",
    subtitle: "Técnica Cacau Iluminado",
    desc: "Aprenda a técnica que entrega iluminação natural, baixa manutenção e alto valor no atendimento.",
    investment: "12x de R$ 22,75 ou R$ 220,00 à vista",
    cta: "Quero garantir minha vaga",
    href: KIWIFY_CHECKOUT_URL,
  },
  {
    icon: Users,
    title: "Curso presencial/VIP",
    subtitle: "Mentoria prática e direcionada",
    desc: "Técnica exclusiva ideal para profissionais que querem se destacar e aumentar o valor dos seus serviços.",
    cta: "Agendar pelo WhatsApp",
    href: whatsappLink(vipCourseMessage),
  },
];

export const Courses = () => (
  <section id="cursos" className="bg-espresso py-24 text-primary-foreground lg:py-36">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="max-w-3xl">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold">Para profissionais · Vagas limitadas</span>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl text-balance">
          Curso Completo Cacau Iluminado
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/70">
          Ideal para cabeleireiros que desejam dominar uma técnica moderna, natural e altamente
          rentável. Você vai aprender, passo a passo, como criar o efeito de moreno iluminado
          utilizando apenas coloração, respeitando a base da cliente. Domine a técnica que é
          tendência absoluta em 2025.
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
          <p className="text-[10px] uppercase tracking-[0.3em] text-gold">O que você vai adquirir</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-primary-foreground/70">
            <li><span className="text-gold">✔ Ferramentas e produtos:</span> guia completo das ferramentas e produtos utilizados para a aplicação da técnica e como implementar no seu salão.</li>
            <li><span className="text-gold">✔ Diagnóstico:</span> entenda como escolher a melhor técnica para cada cabelo e como preservar a saúde dos fios com a química.</li>
            <li><span className="text-gold">✔ Tratamento pré e pós-química:</span> aprenda na prática os tratamentos para manter a saúde, o brilho e a durabilidade da cor.</li>
            <li><span className="text-gold">✔ Aplicação da técnica:</span> aula prática completa do "Cacau Iluminado", com mescla de tons e naturalidade.</li>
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
                <div className="mt-6 border border-gold/30 bg-primary-foreground/[0.04] p-5">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold">Invista na sua carreira</p>
                  <p className="mt-3 text-xs leading-relaxed text-primary-foreground/60">
                    O valor estimado de tudo que você vai ter acesso é de{" "}
                    <span className="line-through">R$ 550,90</span>.
                  </p>
                  <p className="mt-3 font-display text-2xl text-gold">{course.investment}</p>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-gold">7 dias de garantia</p>
                  <p className="mt-3 text-[11px] leading-relaxed text-primary-foreground/70">
                    Está inseguro(a)? Entre hoje para o curso e experimente! Se não gostar,
                    devolvemos 100% do seu dinheiro dentro do prazo de 7 dias.
                  </p>
                </div>
              )}
              <a
                href={course.href}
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