import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const siteUrl = "https://studioschedulle.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Studio Schedulle — Agendamento e pagamento com split automático",
    template: "%s | Studio Schedulle",
  },
  description:
    "Studio Schedulle é a plataforma de agendamento com pagamento integrado (Pix e cartão) para barbearias, estúdios de pilates, personal trainers, salões de manicure e outros profissionais de beleza e bem-estar. Split automático entre você e seus profissionais.",
  keywords: [
    "agendamento online",
    "split de pagamento",
    "sistema para barbearia",
    "sistema para estúdio de pilates",
    "sistema para personal trainer",
    "sistema para salão de beleza",
    "Pix para autônomos",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Studio Schedulle — Agendamento e pagamento com split automático",
    description:
      "Agenda, Pix e cartão com split automático entre estabelecimento e profissionais. Feito para barbearias, estúdios de pilates, personal trainers e autônomos de beleza e bem-estar.",
    url: siteUrl,
    siteName: "Studio Schedulle",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Schedulle — Agendamento e pagamento com split automático",
    description:
      "Agenda, Pix e cartão com split automático entre estabelecimento e profissionais.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${jakarta.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
