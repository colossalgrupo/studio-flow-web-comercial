import { Users, CalendarCheck, Wallet, Landmark } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    icon: Users,
    title: "Cadastre seus profissionais",
    description:
      "Adicione cada barbeiro, esteticista, instrutor ou colega de trabalho, com a comissão combinada entre vocês.",
  },
  {
    icon: CalendarCheck,
    title: "Configure agenda e comissão",
    description:
      "Defina horários, serviços e o percentual de repasse de cada profissional. Tudo customizável por pessoa.",
  },
  {
    icon: Wallet,
    title: "Cliente agenda e paga",
    description:
      "O cliente marca o horário e paga por Pix ou cartão direto pelo Studio Schedulle — sem depender de dinheiro na hora.",
  },
  {
    icon: Landmark,
    title: "Você recebe automaticamente",
    description:
      "O split acontece na hora: a parte de cada profissional e a do estabelecimento caem separadas, sem acerto manual.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Como funciona"
          title="Do cadastro ao repasse, em quatro passos"
          description="Sem planilha, sem maquininha separada e sem fechar caixa no fim do dia."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-border bg-surface p-6"
            >
              <span className="font-display text-sm font-bold text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <step.icon className="h-5 w-5" strokeWidth={2.25} />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted text-pretty">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
