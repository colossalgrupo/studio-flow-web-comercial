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
      "Sim, para o split automático cair certo é preciso que cada profissional cadastre os próprios dados bancários (ou chave Pix) no perfil dele dentro do Studio Schedulle. Isso evita que você precise repassar valores manualmente.",
  },
  {
    question: "Dá pra mudar de plano depois?",
    answer:
      "Sim. Você pode fazer upgrade ou downgrade quando quiser direto no painel — a mudança de taxa e limite de profissionais vale a partir do próximo ciclo de cobrança.",
  },
  {
    question: "Como funcionam os 7 dias grátis?",
    answer:
      "O período começa quando você cadastra seu negócio. No 5º e no 6º dia mandamos um e-mail avisando que está acabando. Com cartão cadastrado, a primeira mensalidade é cobrada no 7º dia se você não cancelar. Com Pix, você paga pelo QR Code enviado por e-mail e autoriza os meses seguintes; sem o pagamento, o acesso é pausado e nada é debitado.",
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
