# Mudanças: redesign

Registro das alterações do redesign que levou o site de inglês-na-raiz para português-na-raiz, removeu o blog e migrou a landing page de serviços. Use este documento para revisitar o que mudou ou para orientar outro agente.

Brief original: [`docs/REDESIGN.md`](./REDESIGN.md). As decisões tomadas durante o trabalho, listadas no fim, valem mais que o brief onde houver diferença.

## Mapa de rotas

| PT (padrão) | EN | Conteúdo |
| --- | --- | --- |
| `/` | — | Home: quem é + duas portas |
| `/servicos` | — | Serviços (só PT) |
| `/portfolio` | `/en` | Portfólio para recrutadores |
| `/stack` | `/en/stack` | Stack |
| `/contato` | `/en/contact` | Contato |
| `/404` | — | Página de erro (bilíngue) |

O blog foi removido: não há `src/content/posts/`, nem `/blog`, nem `/pt/blog`.

## Etapas

### 1. Rotas e idiomas

- Páginas PT movidas de `src/pages/pt/` para a raiz; EN movida para `src/pages/en/`.
- Blog removido (páginas, coleções `blog` e `blogPt`, `src/lib/dates.ts`).
- `src/i18n/ui.ts`: `routes` e `languageSwitch` com o mapa novo.
- `public/_redirects` com os 301 antigos (`/pt`, `/pt/*`, `/projects`, `/services`, `/contact`, `/blog`, `/blog/*`). Nenhuma regra repassa o resto do caminho: o destino é sempre uma página que existe.

### 2. Layout

- Largura de conteúdo em `max-w-3xl`.
- Menu novo, sem o item de bio.
- Tema claro opcional: `:root[data-theme='light']` em `global.css`, botão `#theme-toggle` e script inline no `<head>` que lê `localStorage.theme` antes da primeira pintura.

### 3. Conteúdo

- `content.config.ts`: `descriptionPt`, `highlightsPt` e `status` no schema de projetos.
- Descrições PT e highlights escritos para os 7 projetos.
- `src/config/site.ts` e `src/i18n/ui.ts` revisados.

### 4. Home

- Duas portas: "quero um serviço" (`/servicos`) e "sou recrutador" (`/portfolio`).
- Projetos em destaque com `byOrder` (`src/lib/projects.ts`).

### 5. Portfólio

- `src/components/PortfolioPage.astro` compartilhado por `/portfolio` e `/en`.
- Currículos em `public/cv/samuel-bernardo-cv-pt.pdf` e `-en.pdf`.

### 6. Serviços

- **6a, estrutura e conteúdo:** `src/config/services.ts` (preços, mensagens e `whatsappLink(intent)`), componentes em `src/components/servicos/`, página `src/pages/servicos.astro` na ordem da seção 5 do brief.
- **6b, visual:** tokens do site em tudo, sem cartões com fundo ou sombra, `max-w-3xl`, animações `rise`/`reveal`, `btn-solid` nos botões principais, marquee com separador `·`.

### 7. Stack, contato e 404

- Stack agrupada em `backend`, `frontend`, `testes e devops` e `ferramentas`, com subtítulo mono. Entraram Prisma, Drizzle, Express, Bun, Hono, Vitest, Docker Compose e JWT.
- `/contato`: caixa "para serviços" com WhatsApp no topo, depois e-mail e redes.
- `/en/contact`: e-mail, redes e download do currículo em inglês. Sem WhatsApp e sem link para `/servicos`.
- `404.astro`: uma página, texto principal em PT, uma linha em EN, links para `/` e `/en`, `noindex`.

### 8. SEO

- `src/i18n/alternates.ts` com os pares `/portfolio/` ↔ `/en/`, `/stack/` ↔ `/en/stack/`, `/contato/` ↔ `/en/contact/` e `x-default` na versão PT.
- `Base.astro` deriva os `<link rel="alternate">` do pathname; `/` e `/servicos/` não têm alternate.
- `astro.config.mjs` injeta os mesmos pares como `xhtml:link` no sitemap.
- Títulos e descrições próprios por página, em PT e EN.
- `scripts/og.mjs` gera `public/og.png` (PT) e `public/og-en.png` (EN), 1200×630, com o texto em contornos a partir da iA Writer Mono. Rode com `pnpm og`.

### 9. Verificação e documentação

- Critérios da seção 10 conferidos um a um, com `pnpm build`, `wrangler dev` e navegador.
- Este documento, `docs/DOCUMENTACAO.md` e `README.md` atualizados.
- `REDESIGN.md` movido para `docs/REDESIGN.md`.

## Decisões tomadas durante o trabalho

Valem mais que o brief onde houver diferença.

- **`/servicos` usa o hero sem mockups.** As duas opções foram apresentadas lado a lado e a B (só texto e botões) foi escolhida. O código da opção A foi removido de `Hero.astro`.
- **`og-servicos.png` foi removida.** `/servicos` usa o `og.png` padrão. O brief previa uma imagem própria para a página; a decisão foi usar a mesma do site.
- **As páginas em inglês usam `og-en.png`.** `/en`, `/en/stack` e `/en/contact`.
- **Twitter/X removido.** `SITE.socials` tem só LinkedIn e GitHub. As meta tags `twitter:*` continuam no `<head>`, porque servem para o preview de link e não para um perfil.
- **Sem prazos de entrega em `/servicos`.** Nenhum texto com horas, dias ou semanas.
- **Sem amarelo, sem emoji, sem tokens shadcn, sem JetBrains Mono, sem `instrumentation-client.js`.** Nada disso veio da `service-lp`.

## Correção dos redirects

A primeira versão do `_redirects` mandava `/projects` para `/portfolio` e `/contact` para `/contato`, e repassava o resto do caminho (`/projects/*` → `/portfolio/:splat`, `/services/*` → `/servicos/:splat`). Isso levava a páginas inexistentes: `/projects/foo` caía em `/portfolio/foo` (404) e `/services/foo` em `/servicos/foo` (404).

Alinhado ao brief:

| Regra | Destino |
| --- | --- |
| `/projects`, `/projects/*` | `/en` |
| `/contact`, `/contact/*` | `/en/contact` |
| `/services`, `/services/*` | `/servicos` |
| `/pt/projects`, `/pt/projects/*` | `/portfolio` |
| `/pt/services`, `/pt/services/*` | `/servicos` |
| `/pt/contact`, `/pt/contact/*` | `/contato` |
| `/pt/stack`, `/pt/stack/*` | `/stack` |
| `/pt/portfolio`, `/pt/portfolio/*` | `/portfolio` |
| `/pt`, `/pt/*` | `/` |

Nenhuma regra usa `:splat`. Conferido no `wrangler dev`: 22 regras lidas, `/projects`, `/projects/foo`, `/contact`, `/services/foo` e `/pt/contact` respondem 301 para destinos que devolvem 200.

## Verificações feitas

- `pnpm build` sem erros, 9 páginas, nenhuma rota de blog em `dist/`.
- `wrangler dev` com 22 regras de redirect lidas; `/pt`, `/pt/projects`, `/projects`, `/services`, `/blog` e `/blog/qualquer-coisa` respondem 301.
- Tema abre escuro sem `localStorage`, a escolha de claro persiste após recarregar, e o script inline fica no `<head>` antes do `<body>`.
- Contraste mínimo medido nos dois temas: `text-soft` 7,75:1 (escuro) e 6,32:1 (claro); `accent` 10,05:1 e 5,61:1; sublinhados entre 4,93:1 e 10,29:1.
- Botões da home lado a lado em 1280 e empilhados em 360, ambos navegando.
- `/servicos`: preços fora de `<details>`, 10 links `wa.me` com 8 mensagens distintas.
- Nenhum link para `/servicos` em `/en`, `/en/stack` ou `/en/contact`.
- Sem scroll horizontal em 360px nas 8 rotas e no 404.
- `prefers-reduced-motion`: nenhuma animação e nenhum elemento oculto nas 8 rotas.

Não verificado: deploy real na Cloudflare; preview de link em redes sociais; leitores de tela.
