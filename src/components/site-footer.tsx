import { Waves, Mail, AtSign } from "lucide-react";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Waves className="h-5 w-5" strokeWidth={2.5} />
            </span>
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
              <a href="#como-funciona" className="hover:text-foreground">
                Como funciona
              </a>
            </li>
            <li>
              <a href="#planos" className="hover:text-foreground">
                Planos e preços
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-foreground">
                Perguntas frequentes
              </a>
            </li>
            <li>
              <a href="#assinar" className="hover:text-foreground">
                Criar conta
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Institucional</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
            <li>
              <a href="#" className="hover:text-foreground">
                Termos de uso
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-foreground">
                Política de privacidade
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Contato</h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-muted">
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

      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Studio Schedulle. Todos os direitos reservados.</p>
          <p>CNPJ 00.000.000/0001-00</p>
        </Container>
      </div>
    </footer>
  );
}
