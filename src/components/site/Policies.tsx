import { CalendarCheck, Clock, ShieldCheck } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

const policies = [
  { icon: ShieldCheck, title: "Agendamento", desc: "Horários são confirmados mediante pagamento antecipado." },
  { icon: CalendarCheck, title: "Reagendamento", desc: "Alterações devem ser solicitadas com 24h de antecedência." },
  { icon: Clock, title: "Pontualidade", desc: "Tolerância máxima de atraso de 10 minutos para preservar a agenda." },
];

export const Policies = () => (
  <section className="bg-background py-24 lg:py-32">
    <div className="mx-auto max-w-7xl px-6 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">Políticas</span>
          <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl text-balance">
            Organização para uma experiência tranquila.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            Para garantir exclusividade, preparo técnico e pontualidade, seguimos políticas claras desde o primeiro contato.
          </p>
          <a href={whatsappLink("Oi! Vim pelo site 😊 Quero agendar e entender as políticas de atendimento.")} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 border border-gold px-7 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition hover:bg-gold hover:text-primary-foreground">
            Agendar com segurança <span>→</span>
          </a>
        </div>
        <div className="grid gap-4">
          {policies.map((policy) => {
            const Icon = policy.icon;
            return (
              <article key={policy.title} className="flex gap-5 border border-gold/10 bg-card p-6 shadow-soft">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/30 text-gold">
                  <Icon className="h-5 w-5" strokeWidth={1.3} />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-foreground">{policy.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{policy.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);