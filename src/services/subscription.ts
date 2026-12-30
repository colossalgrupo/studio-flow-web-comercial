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

/** Página do painel onde se digita o código recebido por e-mail. */
export function urlDeConfirmacao(email: string): string {
  const painel = process.env.NEXT_PUBLIC_PAINEL_URL || "https://app.studioschedulle.com.br";
  return `${painel.replace(/\/$/, "")}/confirmar-email?email=${encodeURIComponent(email)}`;
}

/**
 * Cria a conta (POST /auth/registrar), que dispara o código por e-mail. A confirmação, o
 * primeiro pagamento e o cadastro do estabelecimento acontecem depois, no painel.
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
