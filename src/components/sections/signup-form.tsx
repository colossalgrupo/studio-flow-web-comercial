"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PasswordInput } from "@/components/ui/password-input";
import { cn } from "@/lib/utils";
import { plans, type PlanId } from "@/lib/plans";
import { submitSubscription } from "@/services/subscription";

const planIds = plans.map((plan) => plan.id) as [PlanId, ...PlanId[]];

const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Informe seu nome completo."),
    email: z.email("Informe um email válido."),
    password: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres."),
    confirmPassword: z.string(),
    planId: z.enum(planIds, {
      error: "Selecione um plano.",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "As senhas não conferem.",
    path: ["confirmPassword"],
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
  const [confirmedEmail, setConfirmedEmail] = useState("");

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
      password: "",
      confirmPassword: "",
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
      setConfirmedEmail(values.email);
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
              Falta só um passo!
            </h2>
            <p className="mt-2 text-muted text-pretty">
              Enviamos um link de confirmação para{" "}
              <strong className="text-foreground">{confirmedEmail}</strong>.
              Clique nele (confira o spam também) pra confirmar seu e-mail e
              finalizar a configuração do seu negócio no painel do Studio
              Schedulle.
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
          description="São 7 dias grátis. Preencha seus dados, escolha um plano e a gente cuida do resto."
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

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="text-sm font-semibold">
                Senha
              </label>
              <PasswordInput
                id="password"
                autoComplete="new-password"
                placeholder="••••••••"
                className={cn(
                  "h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent",
                  errors.password && "border-rose"
                )}
                {...register("password")}
              />
              {errors.password && (
                <p className="text-xs text-rose">{errors.password.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirmPassword" className="text-sm font-semibold">
                Confirmar senha
              </label>
              <PasswordInput
                id="confirmPassword"
                autoComplete="new-password"
                placeholder="••••••••"
                className={cn(
                  "h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent",
                  errors.confirmPassword && "border-rose"
                )}
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className="text-xs text-rose">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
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

          <p className="text-xs text-muted">
            O nome do seu negócio, categoria, endereço e outros dados são
            preenchidos depois, direto no painel — assim que você confirmar
            seu e-mail. Lá você também escolhe como pagar depois dos 7 dias
            grátis: cartão, cobrado no 7º dia, ou Pix. Cancelando antes, nada é
            cobrado.
          </p>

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
            Ao continuar você concorda com os{" "}
            <Link href="/termos" target="_blank" className="underline">
              Termos de Uso
            </Link>{" "}
            e a{" "}
            <Link href="/privacidade" target="_blank" className="underline">
              Política de Privacidade
            </Link>{" "}
            do Studio Schedulle.
          </p>
        </form>
      </Container>
    </section>
  );
}
