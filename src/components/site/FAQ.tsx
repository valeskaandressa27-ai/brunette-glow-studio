import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "O resultado vai parecer natural?",
    a: "Sim. Toda a nossa técnica é desenhada para realçar a beleza natural da morena, com transições suaves e tons que conversam com a sua base. O efeito é de quem 'nasceu com o cabelo iluminado'.",
  },
  {
    q: "Esse processo danifica o cabelo?",
    a: "Trabalhamos com produtos de alta qualidade e protocolos exclusivos de proteção. Avaliamos seu fio antes de qualquer química e, em muitos casos, conseguimos iluminar usando apenas coloração — sem descolorante.",
  },
  {
    q: "Como saber qual técnica é ideal para mim?",
    a: "Cada cliente passa por uma consultoria personalizada. Avaliamos sua base, formato do rosto, rotina e estilo para indicar a técnica perfeita — Iluminado, Duo, Alfajor, Hot ou Light.",
  },
  {
    q: "Quanto tempo dura o resultado?",
    a: "Em média, de 3 a 6 meses, dependendo da técnica escolhida e dos cuidados em casa. Na consultoria, indicamos uma rotina simples para preservar o brilho e a cor por mais tempo.",
  },
  {
    q: "Vocês atendem cabelos com química anterior?",
    a: "Sim. Avaliamos cada caso individualmente e, quando necessário, fazemos um plano de correção em etapas para chegar ao resultado desejado com segurança.",
  },
];

export const FAQ = () => (
  <section id="faq" className="bg-background py-24 lg:py-36">
    <div className="mx-auto max-w-4xl px-6 lg:px-12">
      <div className="text-center">
        <span className="text-[11px] uppercase tracking-[0.4em] text-gold-dark">
          Dúvidas frequentes
        </span>
        <h2 className="mt-4 font-display text-4xl text-foreground sm:text-5xl">
          Tudo o que você precisa saber.
        </h2>
      </div>

      <Accordion type="single" collapsible className="mt-14 space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="border border-border bg-card px-6 transition hover:border-gold/50"
          >
            <AccordionTrigger className="py-6 text-left font-display text-xl text-foreground hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);