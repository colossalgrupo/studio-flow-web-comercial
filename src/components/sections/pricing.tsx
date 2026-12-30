import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { plans } from "@/lib/plans";

export function Pricing() {
  return (
    <section id="planos" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Planos e preços"
          title="Um plano pra cada tamanho de negócio"
          description="Taxa por transação cai conforme o plano — você paga menos quanto mais vende. Cancele em até 7 dias com o dinheiro de volta, sem taxa de adesão e sem fidelidade."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-start">
          {plans.map((plan) => {
            const isPremium = plan.highlight === "premium";
            const isPopular = plan.highlight === "popular";

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8",
                  isPopular &&
                    "border-accent bg-surface shadow-xl shadow-accent/10 lg:-translate-y-4",
                  isPremium &&
                    "border-gold/50 bg-gradient-to-b from-gold/10 to-surface",
                  !isPopular && !isPremium && "border-border bg-surface"
                )}
              >
                {isPopular && (
                  <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    Mais escolhido
                  </span>
                )}
                {isPremium && (
                  <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground">
                    Máximo desempenho
                  </span>
                )}

                <h3 className="font-display text-xl font-bold">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-muted">{plan.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">
                    {plan.priceLabel}
                  </span>
                  <span className="text-sm text-muted">/mês</span>
                </div>
                <p className="mt-2 text-sm font-semibold text-accent">
                  {plan.feeLabel}
                </p>
                <p className="text-sm text-muted">{plan.professionalsLabel}</p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm"
                    >
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          isPremium ? "text-gold" : "text-accent"
                        )}
                      />
                      <span className="text-foreground/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`/?plano=${plan.id}#assinar`}
                  className={buttonVariants({
                    variant: isPremium ? "gold" : "primary",
                    size: "lg",
                    className: "mt-8 w-full",
                  })}
                >
                  Assinar {plan.name}
                </a>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
