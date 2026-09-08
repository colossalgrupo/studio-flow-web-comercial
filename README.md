# Studio Schedulle — Site Comercial

Landing page pública (marketing/vendas) do **Studio Schedulle**, marketplace de
agendamento com pagamento integrado (Pix e cartão, com split automático)
para profissionais de beleza e bem-estar — barbearias, estúdios de pilates,
personal trainers, salões de manicure, podólogas, massoterapistas,
trancistas e outros autônomos do setor.

Este repositório é a **porta de entrada pública** do produto: onde o
empreendedor conhece o Studio Schedulle, compara os planos e cria sua conta. Ele
é diferente dos outros dois repositórios do produto:

- `studio-flow-web` — painel de gestão (uso interno do estabelecimento).
- `studio-flow-android` — app mobile do cliente final.
- `studio-flow-backend` — API em Kotlin + Spring Boot + MongoDB (em
  desenvolvimento em paralelo).

## Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [react-hook-form](https://react-hook-form.com) + [zod](https://zod.dev) para validação de formulário
- [lucide-react](https://lucide.dev) para ícones
- Fontes via `next/font/google`: Plus Jakarta Sans (texto) e Sora (títulos)

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Outros scripts:

```bash
npm run build   # build de produção
npm run start   # serve o build de produção
npm run lint    # eslint
```

## Estrutura de pastas

```
src/
├── app/
│   ├── layout.tsx        # fontes, metadata de SEO/Open Graph
│   ├── page.tsx           # composição da landing page
│   └── globals.css        # tokens de design (cores light/dark) e Tailwind
├── components/
│   ├── ui/                 # primitivos (Button, Container, SectionHeading)
│   ├── sections/            # seções da landing page
│   │   ├── hero.tsx
│   │   ├── how-it-works.tsx
│   │   ├── pricing.tsx
│   │   ├── faq.tsx
│   │   └── signup-form.tsx  # formulário de cadastro/assinatura
│   ├── site-header.tsx
│   └── site-footer.tsx
├── lib/
│   ├── plans.ts             # fonte única de verdade dos planos e categorias
│   └── utils.ts             # helper cn() (clsx + tailwind-merge)
└── services/
    └── subscription.ts      # camada isolada de submissão do formulário
```

### Sobre o formulário de assinatura

O backend (`studio-flow-backend`) ainda está em desenvolvimento, então o
cadastro em `src/components/sections/signup-form.tsx` valida os dados no
client (nome, email, nome do negócio, categoria e plano) e envia via
`src/services/subscription.ts` — hoje uma função **mockada** que simula
latência de rede e retorna sucesso. Essa camada foi isolada de propósito:
quando a API real estiver pronta, basta trocar a implementação de
`submitSubscription` por uma chamada `fetch` real, sem tocar nos
componentes de UI.

## Identidade visual

A paleta segue a marca Studio Schedulle, consistente com os demais produtos,
com suporte a tema claro e escuro (`prefers-color-scheme`):

| Token | Light | Dark |
| --- | --- | --- |
| Accent (verde-salão) | `#0F6B5C` | `#48C7A6` |
| Gold (destaque plano Diamond) | `#B8863A` | `#D9A857` |
| Rose (tag/categoria) | `#B15A46` | `#D98A73` |
| Background | `#F5F6F3` | `#101513` |
| Surface | `#FFFFFF` | `#161D1A` |

## Planos

| Plano | Mensalidade | Taxa por transação | Profissionais |
| --- | --- | --- | --- |
| Standard | R$ 49,90 | 5% | Até 3 |
| Black | R$ 89,90 | 2,5% | Até 10 |
| Diamond | R$ 189,90 | 1,5% | Ilimitados |

## Deploy

Este site roda na mesma instância EC2 do `studio-flow-backend` e do
`studio-flow-web`, como um terceiro processo Next.js standalone atrás do
Caddy (mesmo padrão dos outros dois — sem custo adicional, sem depender de
uma conta externa como a Vercel):

1. `npm ci && npm run build` (com `output: "standalone"` no
   `next.config.ts`).
2. `.next/standalone/server.js` roda via systemd
   (`studioschedulle-comercial.service`) na porta `3001`, com
   `HOSTNAME=127.0.0.1`.
3. O Caddy expõe a porta como `www.studioschedulle.com.br` (com HTTPS
   automático via Let's Encrypt) e redireciona
   `studioschedulle.com.br` → `https://www.studioschedulle.com.br`.
4. Redeploy: `git pull`, `npm ci`, `npm run build`, copiar `.next/static`
   para dentro de `.next/standalone/.next/static`, `systemctl restart
   studioschedulle-comercial`.
