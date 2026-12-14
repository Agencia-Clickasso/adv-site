# Lucimeire Xavier Advocacia — site

Site institucional em Next.js (App Router) para advocacia tributária empresarial. Base no Centro de São Bernardo do Campo, atendimento no ABC, capital, Grande São Paulo e outras regiões (online). Pilar comercial em Direito Tributário, com blog, teses e páginas de pergunta (GEO).

Produção: **https://www.lucimeirexavieradvocacia.adv.br**

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 3 + shadcn/ui
- MDX (`next-mdx-remote`) para o blog
- libSQL/Turso para posts e admin do blog
- Vitest, ESLint, Prettier e Husky/lint-staged

## Comandos

```bash
npm ci               # instala dependências
npm run dev          # http://localhost:3000
npm run build        # build de produção
npm start            # serve o build
npm test             # Vitest
npm run typecheck    # tsc --noEmit
npm run lint         # ESLint
npm run format:check # Prettier
npm run ci           # lint + format + typecheck + test + build
```

Node 22 (igual ao CI e ao Cleat). As fontes são self-hosted — o build não busca nada em `fonts.googleapis.com`.

## Rotas

| Rota                                                 | O quê                                          |
| ---------------------------------------------------- | ---------------------------------------------- |
| `/`                                                  | Home com serviços, prova, blog e contato       |
| `/areas/{slug}`                                      | 9 áreas; `direito-tributario` é a página pilar |
| `/advogada-tributarista-sao-bernardo-do-campo`       | Página local (base do escritório)              |
| `/advogada-tributarista-sao-paulo`                   | Página local (capital)                         |
| `/advogada-tributarista-grande-sao-paulo-e-interior` | Página local (região)                          |
| `/blog`, `/blog/[slug]`                              | Hub e posts (MDX + Turso)                      |
| `/teses-e-oportunidades-tributarias`                 | Catálogo de teses analisadas                   |
| `/perguntas`, `/perguntas/[slug]`                    | Hub e 27 páginas de pergunta (GEO)             |
| `/admin`                                             | Admin do blog com magic link (Turso + Resend)  |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt`           | SEO/GEO                                        |

## Conteúdo

### Blog (MDX)

Posts em `content/blog/*.mdx` com frontmatter: `title`, `excerpt`, `date`, `category`, `author`, `published`, `primaryKeyword`, `intent`, `ctaVariant`. O admin em `/admin` grava posts no Turso e eles aparecem junto dos arquivos (`lib/blog-repo.ts`).

### Perguntas (GEO)

O catálogo fica em `lib/perguntas/`, agrupado por tema (`contratar`, `cobranca`, `planejamento`, `creditos`, `prevencao`, `local`). Cada item tem `question` (vira o H1), `answer` (resposta direta), `sections`, `table`, `steps`, `faqs`, `related` e `keywords`.

Para adicionar uma pergunta: inclua o objeto no arquivo do tema. A rota `/perguntas/[slug]` (SSG), o sitemap e o hub são gerados automaticamente a partir do catálogo. O padrão da página é: resposta direta no topo, tabela, caminho em 3 passos, FAQ e JSON-LD `FAQPage` + `BreadcrumbList`.

As páginas de pergunta são "dark": ficam fora do menu principal e são linkadas pelo rodapé, pela página de Direito Tributário, pela home e entre si.

## SEO/GEO

- Metadados e canonical em `lib/seo.ts`; JSON-LD de `LegalService`, `Service`, `FAQPage`, `BreadcrumbList` e `ItemList`.
- `app/sitemap.ts` monta a lista com rotas estáticas, áreas, perguntas e posts. `app/robots.ts` libera o rastreamento e aponta o sitemap.
- `public/llms.txt` resume o escritório (endereço, telefone, horários, áreas) e lista as URLs canônicas.
- Search Console: propriedade `sc-domain:lucimeirexavieradvocacia.adv.br`; sitemap `https://www.lucimeirexavieradvocacia.adv.br/sitemap.xml`.

## Fontes

`lib/fonts/` guarda os woff2 variáveis (subset latin) de Cormorant Garamond e Manrope, com as licenças OFL. `lib/blog-design.ts` usa `next/font/local`. Não reintroduzir `next/font/google`: o build precisa ser offline (o deploy já falhou uma vez buscando o Google Fonts).

## Deploy

- Cleat: app `adv-site` (id 208), servidor `gestaobem-cx43`, porta 4198, unit `node-adv-site`.
- Repositório: `Agencia-Clickasso/adv-site` (branch `main`).
- Push em `main` dispara o deploy pelo webhook. Manual: `cleat deploy app=adv-site ref=main` ou a tool MCP `deploy`.
- Domínio: `www.lucimeirexavieradvocacia.adv.br` (apex redireciona 308 para `www`), com alias `adv-site.apps.gestaobem.com`. TLS pelo Caddy/Let's Encrypt no servidor.
- PRs rodam o CI (lint, format, typecheck, test, build) e geram preview na Netlify.

## Variáveis de ambiente

| Variável                    | Uso                                     |
| --------------------------- | --------------------------------------- |
| `NEXT_PUBLIC_GA_ID`         | Google Analytics 4                      |
| `TURSO_DATABASE_URL`        | Banco dos posts/admin                   |
| `TURSO_AUTH_TOKEN`          | Token do Turso                          |
| `BLOG_ADMIN_ALLOWED_EMAILS` | Allowlist de e-mails do admin (vírgula) |
| `NEXTAUTH_URL`              | Base URL do magic link                  |
| `RESEND_API_KEY`            | Envio do magic link                     |
| `RESEND_FROM_EMAIL`         | Remetente do magic link                 |

Segredos ficam nas env vars do Cleat; nunca commitar tokens nem o SQLite.

## Estrutura

```
app/            rotas (App Router), sitemap e robots
components/     seções da home, UI, perguntas, JsonLd
content/blog/   posts em MDX
lib/            seo, blog, perguntas/, fonts/, turso, admin
public/         imagens e llms.txt
docs/seo/       plano de cluster e rotina operacional
```

## Docs

- `docs/seo/plano-cluster-tributario-q2-2026.md`
- `docs/seo/backlog-editorial-tributario.md`
- `docs/seo/rotina-operacional-gsc-semanal.md`
- `docs/seo/checklist-validacao-pos-deploy-seo.md`

## Convenções

Prettier sem ponto e vírgula, aspas duplas, 100 colunas. Arquivos curtos e funções pequenas. Testes novos em Vitest; o pre-commit roda lint-staged e a suíte.

Regras para agentes de código (comandos, invariantes e armadilhas): `AGENTS.md`.
