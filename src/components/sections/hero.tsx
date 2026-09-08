import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";

const audiences = [
  "Barbearias",
  "Estúdios de pilates",
  "Personal trainers",
  "Salões de manicure",
  "Podólogas",
  "Massoterapeutas",
  "Trancistas",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 left-[-15%] h-[26rem] w-[26rem] rounded-full bg-gold/15 blur-3xl"
      />

      <Container className="relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <div className="flex flex-wrap gap-2">
            {audiences.slice(0, 4).map((audience) => (
              <span
                key={audience}
                className="rounded-full border border-rose/30 bg-rose/10 px-3 py-1 text-xs font-semibold text-rose"
              >
                {audience}
              </span>
            ))}
            <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
              +{audiences.length - 4} categorias
            </span>
          </div>

          <h1 className="font-display mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Agenda cheia e{" "}
            <span className="text-accent">pagamento na hora</span>, com o
            split já resolvido.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted text-pretty">
            O Studio Schedulle junta agendamento online e pagamento por Pix ou
            cartão em um só lugar. A cada atendimento, sua parte e a dos seus
            profissionais são divididas automaticamente — sem planilha, sem
            fiado, sem cobrar comissão no fim do mês.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#assinar"
              className={buttonVariants({ variant: "primary", size: "lg" })}
            >
              Criar minha conta grátis
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#planos"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              Ver planos e preços
            </a>
          </div>

          <ul className="mt-8 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:gap-6">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Sem taxa de
              adesão
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Split
              automático a cada venda
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-accent" /> Cancele quando
              quiser
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="rounded-3xl border border-border bg-surface p-6 shadow-xl shadow-foreground/5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="text-sm text-muted">Corte + barba</p>
                <p className="font-display text-lg font-bold">
                  Hoje, 14:30
                </p>
              </div>
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                Pago via Pix
              </span>
            </div>

            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Valor do serviço</span>
                <span className="font-semibold">R$ 80,00</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Taxa Studio Schedulle (2,5%)</span>
                <span className="font-semibold text-rose">- R$ 2,00</span>
              </div>
              <div className="h-px bg-border" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Repasse · profissional</span>
                <span className="font-semibold text-accent">R$ 62,40</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Repasse · estabelecimento</span>
                <span className="font-semibold text-accent">R$ 15,60</span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-gold/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-gold">
                Split automático
              </p>
              <p className="mt-1 text-sm text-muted">
                Cada parte cai direto na conta certa. Ninguém precisa fechar
                caixa no fim do dia.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
