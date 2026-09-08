"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { categories, plans, type PlanId } from "@/lib/plans";
import { submitSubscription } from "@/services/subscription";

const planIds = plans.map((plan) => plan.id) as [PlanId, ...PlanId[]];

const signupSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo."),
  email: z.email("Informe um email válido."),
  businessName: z
    .string()
    .trim()
    .min(2, "Informe o nome do seu negócio."),
  category: z.string().min(1, "Selecione uma categoria."),
  planId: z.enum(planIds, {
    error: "Selecione um plano.",
  }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

function isPlanId(value: string): value is PlanId {
  return (planIds as string[]).includes(value);
}

export function SignupForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmedPlanId, setConfirmedPlanId] = useState<PlanId>("black");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      businessName: "",
      category: "",
      planId: "black",
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const planFromUrl = params.get("plano");
    if (planFromUrl && isPlanId(planFromUrl)) {
      setValue("planId", planFromUrl);
    }
  }, [setValue]);

  async function onSubmit(values: SignupFormValues) {
    setStatus("submitting");
    setErrorMessage("");

    const result = await submitSubscription(values);

    if (result.success) {
      setConfirmedPlanId(values.planId);
      setStatus("success");
    } else {
      setStatus("error");
      setErrorMessage(result.message);
    }
  }

  if (status === "success") {
    return (
      <section id="assinar" className="py-20 sm:py-28">
        <Container className="max-w-xl">
          <div className="flex flex-col items-center rounded-3xl border border-accent/30 bg-accent/5 p-10 text-center">
            <CheckCircle2 className="h-12 w-12 text-accent" />
            <h2 className="font-display mt-4 text-2xl font-bold">
              Conta criada com sucesso!
            </h2>
            <p className="mt-2 text-muted text-pretty">
              Recebemos seu cadastro no plano{" "}
              <strong className="text-foreground">
                {plans.find((p) => p.id === confirmedPlanId)?.name}
              </strong>
              . Em breve nosso time entra em contato pra liberar o acesso ao
              painel do Studio Schedulle.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="assinar" className="py-20 sm:py-28">
      <Container className="max-w-xl">
        <SectionHeading
          eyebrow="Cadastro"
          title="Crie sua conta e comece a agendar"
          description="Preencha seus dados, escolha um plano e a gente cuida do resto."
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-10 flex flex-col gap-5 rounded-3xl border border-border bg-surface p-8"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-semibold">
              Seu nome
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              placeholder="Ex.: Juliana Alves"
              className={cn(
                "h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent",
                errors.name && "border-rose"
              )}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-rose">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-sm font-semibold">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="voce@email.com"
              className={cn(
                "h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent",
                errors.email && "border-rose"
              )}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-rose">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="businessName" className="text-sm font-semibold">
              Nome do negócio
            </label>
            <input
              id="businessName"
              type="text"
              autoComplete="organization"
              placeholder="Ex.: Barbearia Alves"
              className={cn(
                "h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent",
                errors.businessName && "border-rose"
              )}
              {...register("businessName")}
            />
            {errors.businessName && (
              <p className="text-xs text-rose">
                {errors.businessName.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="category" className="text-sm font-semibold">
              Categoria
            </label>
            <select
              id="category"
              defaultValue=""
              className={cn(
                "h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent",
                errors.category && "border-rose"
              )}
              {...register("category")}
            >
              <option value="" disabled>
                Selecione uma categoria
              </option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs text-rose">{errors.category.message}</p>
            )}
          </div>

          <fieldset className="flex flex-col gap-1.5">
            <legend className="text-sm font-semibold">Plano</legend>
            <div className="mt-1 grid gap-2 sm:grid-cols-3">
              {plans.map((plan) => (
                <label
                  key={plan.id}
                  className={cn(
                    "cursor-pointer rounded-xl border border-border bg-background px-3 py-3 text-center text-sm font-semibold transition-colors has-checked:border-accent has-checked:bg-accent/10 has-checked:text-accent"
                  )}
                >
                  <input
                    type="radio"
                    value={plan.id}
                    className="sr-only"
                    {...register("planId")}
                  />
                  {plan.name}
                  <span className="mt-0.5 block text-xs font-normal text-muted">
                    {plan.priceLabel}/mês
                  </span>
                </label>
              ))}
            </div>
            {errors.planId && (
              <p className="text-xs text-rose">{errors.planId.message}</p>
            )}
          </fieldset>

          {status === "error" && (
            <p className="rounded-xl bg-rose/10 px-4 py-3 text-sm text-rose">
              {errorMessage || "Não foi possível concluir seu cadastro. Tente novamente."}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={status === "submitting"}
            className="mt-2 w-full"
          >
            {status === "submitting" && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}
            {status === "submitting" ? "Enviando..." : "Criar minha conta"}
          </Button>

          <p className="text-center text-xs text-muted">
            Ao continuar você concorda com os Termos de Uso e a Política de
            Privacidade do Studio Schedulle.
          </p>
        </form>
      </Container>
    </section>
  );
}
