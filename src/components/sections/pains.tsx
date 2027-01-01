import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const groups = [
  {
    audience: "Para o estabelecimento",
    columns: "lg:grid-cols-4",
    pains: [
      {
        pain: "O cliente marca e não aparece",
        solution:
          "O horário só é confirmado depois do pagamento. Quem não paga não segura a vaga.",
      },
      {
        pain: "A agenda vive presa no WhatsApp",
        solution:
          "O cliente vê os horários livres e marca sozinho, a qualquer hora, sem esperar a sua resposta.",
      },
      {
        pain: "Conta de comissão no fim do mês",
        solution:
          "A cada venda, o sistema já calcula a parte da casa e a do profissional, com a comissão que você definiu.",
      },
      {
        pain: "Discussão na hora do cancelamento",
        solution:
          "Você define quanto devolve conforme a antecedência, e o reembolso segue essa regra.",
      },
    ],
  },
  {
    audience: "Para o profissional",
    columns: "lg:grid-cols-2",
    pains: [
      {
        pain: "Não saber quanto tem a receber",
        solution:
          "No app, ele acompanha a agenda, o que tem a receber e o que já foi repassado.",
      },
      {
        pain: "Combinar folga por mensagem",
        solution:
          "Ele pede o bloqueio do horário pelo app, e o gestor aprova ou recusa no painel.",
      },
    ],
  },
];

export function Pains() {
  return (
    <section id="vantagens" className="scroll-mt-16 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Vantagens"
          title="As dores do dia a dia, e como a gente resolve"
          description="Menos tempo no WhatsApp e na conta de comissões, para quem administra e para quem atende."
        />

        {groups.map((group) => (
          <div key={group.audience} className="mt-14">
            <h3 className="font-display text-xl font-bold">{group.audience}</h3>
            <ul className={`mt-6 grid gap-6 sm:grid-cols-2 ${group.columns}`}>
              {group.pains.map((item) => (
                <li
                  key={item.pain}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <h4 className="font-display text-lg font-bold text-balance">
                    {item.pain}
                  </h4>
                  <p className="mt-4 flex gap-2 text-sm text-muted text-pretty">
                    <CheckCircle2
                      aria-hidden
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    />
                    {item.solution}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <p className="mt-8 text-center text-sm text-muted text-pretty">
          Os apps do cliente e do profissional chegam em breve no Android.
        </p>
      </Container>
    </section>
  );
}
