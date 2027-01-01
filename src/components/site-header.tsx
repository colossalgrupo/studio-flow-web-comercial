import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";

const navLinks = [
  { href: "/#vantagens", label: "Vantagens" },
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#apps", label: "Apps" },
  { href: "/#planos", label: "Planos" },
  { href: "/#faq", label: "Perguntas frequentes" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between sm:h-20">
        <Link href="/#top" className="flex items-center gap-2 font-display text-lg font-bold">
          <Image src="/brand/mark.svg" alt="" width={43} height={36} />
          Studio Schedulle
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#assinar"
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          Criar minha conta
        </Link>
      </Container>
    </header>
  );
}
