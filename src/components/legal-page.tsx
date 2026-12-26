import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Container } from "@/components/ui/container";

export const contactEmail = "contato@studioschedulle.com.br";

export function LegalPage({
  title,
  updatedAt,
  children,
}: {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <h1 className="font-display text-3xl font-bold text-balance sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-muted">Atualizado em {updatedAt}.</p>
          <div className="mt-10 text-[15px] leading-7 text-pretty [&_a]:text-accent [&_a]:underline [&_h2]:font-display [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
            {children}
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
