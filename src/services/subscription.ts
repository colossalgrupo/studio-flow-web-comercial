import type { PlanId } from "@/lib/plans";

export interface SubscriptionRequest {
  name: string;
  email: string;
  password: string;
  planId: PlanId;
}

export interface SubscriptionResponse {
  success: true;
}

export interface SubscriptionError {
  success: false;
  message: string;
}

function apiUrl(): string {
  const url = process.env.NEXT_PUBLIC_API_URL;
  if (!url) throw new Error("NEXT_PUBLIC_API_URL não configurada.");
  return url.replace(/\/$/, "");
}

/**
 * Cria a conta (POST /auth/registrar) no backend real. Isso só cria o usuário e dispara
 * o e-mail de verificação — o cadastro do estabelecimento (endereço, CPF/CNPJ, plano
 * aplicado de fato) acontece depois, no painel (app.studioschedulle.com.br/onboarding),
 * assim que a pessoa confirma o e-mail. Não dá pra pular a verificação de e-mail nem
 * pra criar o estabelecimento aqui, porque login só é liberado após confirmar o e-mail.
 */
export async function submitSubscription(
  data: SubscriptionRequest
): Promise<SubscriptionResponse | SubscriptionError> {
  let response: Response;
  try {
    response = await fetch(`${apiUrl()}/auth/registrar`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nome: data.name,
        email: data.email,
        senha: data.password,
        tipoPerfil: "EMPREENDEDOR",
        planoPreferido: data.planId,
      }),
    });
  } catch {
    return {
      success: false,
      message: "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.",
    };
  }

  if (!response.ok) {
    const json = await response.json().catch(() => null);
    const mensagem: string =
      (json && (json.mensagem || json.message)) || "Não foi possível concluir seu cadastro.";
    return { success: false, message: mensagem };
  }

  return { success: true };
}
