# AGENTS.md

Site da Lucimeire Xavier Advocacia: Next.js 16 (App Router), React 19, TypeScript, Tailwind 3, MDX e Turso. Produção em `https://www.lucimeirexavieradvocacia.adv.br` (Cleat `adv-site`).

## Comandos

- Instalar: `npm ci` (Node 22).
- Validar tudo em um comando: `npm run ci` (lint + format + typecheck + test + build).
- Desenvolvimento: `npm run dev` (porta 3000).
- Testes: `npm test` (Vitest).
- Formatar: `npm run format:check` / `npx prettier --write .`.

## Deploy

- Repo `Agencia-Clickasso/adv-site`, branch `main`. Nunca commitar direto na `main`: abrir PR, esperar CI verde e mergear.
- Push na `main` dispara o deploy no Cleat pelo webhook. Manual: `cleat deploy app=adv-site ref=main`.
- Host: `www.lucimeirexavieradvocacia.adv.br` (apex redireciona 308), alias `adv-site.apps.gestaobem.com`.

## Invariantes

- **Fontes**: `lib/fonts/` com woff2 variáveis (Cormorant Garamond e Manrope) e `next/font/local`. Nunca voltar para `next/font/google` — o build precisa ser offline (já falhou buscando o Google Fonts no deploy).
- **Perguntas (GEO)**: catálogo em `lib/perguntas/` agrupado por tema. Cada item precisa de `question` (H1), `answer` (resposta direta), `sections`, `faqs`, `related` e `updatedAt`. A rota `/perguntas/[slug]`, o hub e o sitemap são gerados do catálogo; não criar página solta.
- **Páginas de pergunta são dark**: fora do menu principal, linkadas pelo rodapé, área tributária, home e entre si.
- **SEO**: metadados/canonical via `lib/seo.ts`; JSON-LD `LegalService`, `Service`, `FAQPage`, `BreadcrumbList`, `ItemList`. Toda rota nova entra em `app/sitemap.ts`.
- **Copy**: português, tom do escritório. Nada inventado — sem preço de honorários, promessa de resultado, número de êxito ou fato não confirmado no site.
- **Blog**: posts em `content/blog/*.mdx` (frontmatter: title, excerpt, date, category, author, published). O admin grava no Turso; não editar o banco por fora.
- **Segredos**: só nas env vars do Cleat. Nunca commitar tokens, `.env` ou SQLite.
- **Arquivos**: manter < 500 linhas (alvo 200–300); funções de 4–20 linhas; nomes específicos e greppáveis.
- **Testes**: comportamento novo ganha teste em Vitest; bugfix ganha regressão. O pre-commit roda lint-staged e a suíte.

## Estrutura

```
app/            rotas (home, áreas, blog, teses, perguntas, admin), sitemap e robots
components/     seções da home, UI, componentes de pergunta, JsonLd
content/blog/   posts em MDX
lib/            seo, blog, perguntas/, fonts/, turso, admin
public/         imagens e llms.txt
docs/seo/       plano de cluster e rotina operacional
```

## Armadilhas

- `NODE_ENV=production` no ambiente faz o npm pular devDependencies; instalar local com `NODE_ENV=development`.
- O sitemap inclui 60 URLs (rotas + áreas + 27 perguntas + posts). Se mudar o catálogo, conferir a contagem.
- `TrackedLink` é client component; pode ser usado de server components, mas os props de tracking (`ctaLabel`, `ctaLocation`) são obrigatórios.
- O build no Cleat roda `next build --webpack`; não trocar o runtime sem ajustar o deploy.
