import Image from "next/image";
import Link from "next/link";
import { Mail, AtSign, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { WHATSAPP_URL } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <Image src="/brand/mark.svg" alt="" width={43} height={36} />
            Studio Schedulle
          </div>
          <p className="mt-4 text-sm text-muted text-pretty">
            Agendamento e pagamento com split automático para profissionais
            de beleza e bem-estar.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Produto</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
            <li>
              <Link href="/#como-funciona" className="hover:text-foreground">
                Como funciona
              </Link>
            </li>
            <li>
              <Link href="/#planos" className="hover:text-foreground">
                Planos e preços
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-foreground">
                Perguntas frequentes
              </Link>
            </li>
            <li>
              <Link href="/#assinar" className="hover:text-foreground">
                Criar conta
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Institucional</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
            <li>
              <Link href="/termos" className="hover:text-foreground">
                Termos de uso
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:text-foreground">
                Política de privacidade
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Contato</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                WhatsApp +55 71 9947-8772
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a
                href="mailto:contato@studioschedulle.com.br"
                className="hover:text-foreground"
              >
                contato@studioschedulle.com.br
              </a>
            </li>
            <li className="flex items-center gap-2">
              <AtSign className="h-4 w-4" />
              <a
                href="https://instagram.com/studioschedulle"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                @studioschedulle
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border pt-6 pb-24">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Studio Schedulle. Todos os direitos reservados.</p>
          <p>Studio Schedulle Serviços · CNPJ 61.617.284/0001-54</p>
        </Container>
      </div>
    </footer>
  );
}
