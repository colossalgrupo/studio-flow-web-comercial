import type { PlanId } from "@/lib/plans";

export interface SubscriptionRequest {
  name: string;
  email: string;
  businessName: string;
  category: string;
  planId: PlanId;
}

export interface SubscriptionResponse {
  success: true;
  subscriptionId: string;
}

export interface SubscriptionError {
  success: false;
  message: string;
}

/**
 * Isolated client for the subscription/signup flow. Today this is mocked —
 * it validates the shape of the request and resolves after a simulated
 * network delay. Once the backend (studio-flow-backend) exposes a real
 * endpoint, only this function needs to change to a real fetch() call;
 * every caller in the UI already talks to this interface.
 */
export async function submitSubscription(
  data: SubscriptionRequest
): Promise<SubscriptionResponse | SubscriptionError> {
  await new Promise((resolve) => setTimeout(resolve, 900));

  if (!data.email.includes("@")) {
    return { success: false, message: "Email inválido." };
  }

  return {
    success: true,
    subscriptionId: `mock_${Date.now().toString(36)}`,
  };
}
