# Studio Schedule — Site Comercial

Landing page pública (marketing/vendas) do **Studio Schedule**, marketplace de
agendamento com pagamento integrado (Pix e cartão, com split automático)
para profissionais de beleza e bem-estar — barbearias, estúdios de pilates,
personal trainers, salões de manicure, podólogas, massoterapistas,
trancistas e outros autônomos do setor.

Este repositório é a **porta de entrada pública** do produto: onde o
empreendedor conhece o Studio Schedule, compara os planos e cria sua conta. Ele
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

A paleta segue a marca Studio Schedule, consistente com os demais produtos,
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

Este projeto está pronto para deploy gratuito na [Vercel](https://vercel.com)
— plataforma criada pela mesma equipe do Next.js, com CDN global e um plano
free (Hobby) suficiente para o volume de tráfego deste site público.

1. Acesse [vercel.com/new](https://vercel.com/new) e importe este
   repositório (`colossalgrupo/studio-flow-web-comercial`).
2. A Vercel detecta automaticamente o framework **Next.js** — não é preciso
   configurar build command, output directory nem install command
   manualmente.
3. Configure as variáveis de ambiente listadas em
   [`.env.local.example`](./.env.local.example) em **Settings → Environment
   Variables** (hoje nenhuma é obrigatória, pois o formulário de assinatura
   ainda está mockado; veja [Sobre o formulário de assinatura](#sobre-o-formulário-de-assinatura)).
4. Clique em **Deploy**. Cada push na branch `main` gera um novo deploy de
   produção automaticamente; pull requests geram preview deployments.
5. Domínio próprio (opcional): em **Settings → Domains**, adicione o domínio
   (ex. `studioschedule.com.br`) e aponte o DNS conforme instruído pela Vercel.
   Isso também está incluído no plano gratuito.
