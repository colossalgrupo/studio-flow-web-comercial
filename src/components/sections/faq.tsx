import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const faqs = [
  {
    question: "Como funciona o split entre estabelecimento e profissional?",
    answer:
      "A cada pagamento (Pix ou cartão), o Studio Schedulle desconta a taxa da plataforma e divide o restante automaticamente entre o estabelecimento e o profissional que atendeu, de acordo com o percentual de comissão que você configurar para cada um.",
  },
  {
    question: "Como funciona o repasse: é semanal ou mensal?",
    answer:
      "Você escolhe. Nos planos Black e Diamond dá pra alternar entre repasse semanal e mensal a qualquer momento; no Standard o repasse é semanal, direto na conta cadastrada.",
  },
  {
    question: "Preciso da conta bancária de cada profissional?",
    answer:
      "Sim. Ao cadastrar o profissional no painel, você informa os dados bancários e a chave Pix da conta dele, para o repasse cair no lugar certo. No app do profissional, ele acompanha o que tem a receber e o que já foi repassado.",
  },
  {
    question: "Dá pra mudar de plano depois?",
    answer:
      "Sim. Você pode fazer upgrade ou downgrade quando quiser direto no painel — a mudança de taxa e limite de profissionais vale a partir do próximo ciclo de cobrança.",
  },
  {
    question: "Como funciona o cancelamento em até 7 dias?",
    answer:
      "Você paga o primeiro mês no cadastro, por cartão ou Pix. Se cancelar no painel em até 7 dias desse pagamento, devolvemos o valor inteiro, como garante o Código de Defesa do Consumidor. Depois disso, o cancelamento encerra as próximas cobranças e o acesso vai até o fim do mês pago.",
  },
  {
    question: "Tem taxa de adesão ou fidelidade?",
    answer:
      "Não. Você paga só a mensalidade do plano escolhido mais a taxa por transação. Pode cancelar quando quiser, sem multa.",
  },
  {
    question: "Quais formas de pagamento o cliente final pode usar?",
    answer:
      "Pix e cartão de crédito ou débito. Todo o processamento acontece dentro do Studio Schedulle, então o cliente nunca precisa levar dinheiro nem usar outra maquininha.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow="Perguntas frequentes"
          title="Ainda com dúvidas?"
          description="Separamos as perguntas que mais recebemos de quem está avaliando o Studio Schedulle."
        />

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-surface">
          {faqs.map((faq) => (
            <details key={faq.question} className="group px-6 py-5 open:pb-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold marker:content-none">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-muted text-pretty">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
