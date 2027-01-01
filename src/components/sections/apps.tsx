import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { WHATSAPP_TESTER_URL } from "@/lib/whatsapp";

const apps = [
  {
    name: "App do cliente",
    tagline: "Quem vai ser atendido marca e paga sozinho.",
    image: { src: "/apps/cliente.webp", width: 300, height: 650 },
    alt: "Tela inicial do app do cliente, com o próximo horário e os estabelecimentos perto",
    features: [
      "Encontra estabelecimentos perto de onde está",
      "Escolhe serviço, profissional, dia e horário",
      "Paga por Pix ou cartão direto no app",
      "Remarca, cancela e vê como chegar",
    ],
  },
  {
    name: "App do profissional",
    tagline: "Sua equipe acompanha o dia sem precisar perguntar.",
    image: { src: "/apps/profissional.webp", width: 390, height: 844 },
    alt: "Agenda do dia no app do profissional, com atendimentos, bloqueios e hora extra",
    features: [
      "Vê a agenda do dia e da semana",
      "Acompanha o que tem a receber e o que já foi repassado",
      "Pede bloqueio de horário, que o gestor aprova",
      "Abre hora extra fora do expediente",
    ],
  },
];

export function Apps() {
  return (
    <section id="apps" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Aplicativos"
          title="Dois apps: um para o cliente, outro para a equipe"
          description="Você cuida do negócio pelo painel. O cliente e o profissional têm cada um o seu app no celular."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {apps.map((app) => (
            <div
              key={app.name}
              className="flex flex-col items-center gap-8 rounded-3xl border border-border bg-surface p-8 sm:flex-row sm:items-center lg:flex-col xl:flex-row"
            >
              <Image
                {...app.image}
                alt={app.alt}
                className="h-auto w-52 shrink-0 rounded-[2rem] border-4 border-foreground/10 shadow-xl shadow-foreground/10"
              />
              <div>
                <span className="inline-block rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                  Em breve no Android
                </span>
                <h3 className="font-display mt-4 text-2xl font-bold">
                  {app.name}
                </h3>
                <p className="mt-2 text-sm text-muted text-pretty">
                  {app.tagline}
                </p>
                <ul className="mt-5 space-y-3 text-sm">
                  {app.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p className="text-muted text-pretty">
            Quer usar antes de todo mundo? Entre no grupo de testes.
          </p>
          <a
            href={WHATSAPP_TESTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            Quero testar os apps
          </a>
        </div>
      </Container>
    </section>
  );
}
