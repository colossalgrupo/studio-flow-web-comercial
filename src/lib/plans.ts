export type PlanId = "standard" | "black" | "diamond";

export interface Plan {
  id: PlanId;
  name: string;
  price: number;
  priceLabel: string;
  feeLabel: string;
  professionalsLabel: string;
  tagline: string;
  features: string[];
  highlight?: "popular" | "premium";
}

export const plans: Plan[] = [
  {
    id: "standard",
    name: "Standard",
    price: 49.9,
    priceLabel: "R$ 49,90",
    feeLabel: "5% por transação",
    professionalsLabel: "1 estabelecimento, até 3 profissionais",
    tagline: "Pra quem está começando a organizar a agenda.",
    features: [
      "Agenda online ilimitada",
      "Pagamento por Pix e cartão",
      "Split automático entre você e os profissionais",
      "1 estabelecimento",
      "Até 3 profissionais cadastrados",
      "Repasse semanal",
      "Suporte por email",
    ],
  },
  {
    id: "black",
    name: "Black",
    price: 89.9,
    priceLabel: "R$ 89,90",
    feeLabel: "2,5% por transação",
    professionalsLabel: "3 estabelecimentos, 10 profissionais em cada",
    tagline: "O favorito de barbearias e estúdios em crescimento.",
    features: [
      "Tudo do plano Standard",
      "Taxa reduzida por transação",
      "Até 3 estabelecimentos",
      "Até 10 profissionais por estabelecimento",
      "Comissionamento configurável por profissional",
      "Repasse semanal ou mensal",
      "Suporte prioritário via WhatsApp",
    ],
    highlight: "popular",
  },
  {
    id: "diamond",
    name: "Diamond",
    price: 189.9,
    priceLabel: "R$ 189,90",
    feeLabel: "1,5% por transação",
    professionalsLabel: "10 estabelecimentos, profissionais ilimitados",
    tagline: "Pra redes e estúdios que não param de crescer.",
    features: [
      "Tudo do plano Black",
      "Menor taxa por transação",
      "Até 10 estabelecimentos",
      "Profissionais ilimitados por estabelecimento",
      "Relatórios financeiros avançados",
      "Gerente de conta dedicado",
    ],
    highlight: "premium",
  },
];

export const categories = [
  "Barbearia",
  "Estúdio de pilates",
  "Personal trainer",
  "Salão de manicure e pedicure",
  "Podologia",
  "Massoterapia",
  "Trança e cuidados capilares",
  "Salão de beleza",
  "Estética e bem-estar",
  "Outro",
] as const;
