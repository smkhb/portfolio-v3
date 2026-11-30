# Atualização do samb.fyi — brief para o Claude Code

Este documento descreve uma **atualização** do site atual (`portfolio-v3`, https://github.com/smkhb/portfolio-v3), **não um redesign completo**. Inclui também a **migração da landing page de serviços** (`service-lp`, https://github.com/smkhb/service-lp, publicada em `servicos.samb.fyi`) para dentro do site principal, em `/servicos`, adaptada ao design do site. O visual atual fica: fonte iA Writer Mono, tema escuro, coin flip na foto, sublinhados coloridos aleatórios, animações `rise`/`reveal`, linhas tracejadas e cartões de projeto. O que muda é a estrutura, o conteúdo e alguns ajustes de layout.

Siga as convenções do repositório: `AGENTS.md`, `pnpm`, Tailwind 4 com os tokens de `src/styles/global.css`, e documentação em `docs/`. Ao terminar, registre as mudanças em `docs/MUDANCAS-REDESIGN.md` (mesmo formato de `docs/MUDANCAS-IDIOMAS.md`) e atualize `docs/DOCUMENTACAO.md`.

---

## 1. Objetivo

O site passa a ter **duas frentes**:

1. **Clientes** (pequenos negócios do Brasil): contratar sites, landing pages, chatbots, automações e manutenção. Conversão por WhatsApp.
2. **Recrutadores** (do Brasil e de fora): conhecer o Samuel como **desenvolvedor backend / full-stack júnior** e chamar para entrevista.

A home vira a porta de entrada, com dois botões claros: **"quero um serviço"** e **"sou recrutador"**.

---

## 2. Resumo das mudanças

| Área | Mudança |
| --- | --- |
| Idiomas | **Português na raiz**, inglês em `/en`. Hoje é o contrário |
| Blog | **Removido** (páginas, coleções, posts, `lib/dates.ts` se ficar sem uso) |
| Home | Bio atualizada + dois botões (serviço / recrutador) + projetos em destaque. Sem posts |
| `/servicos` | **Migração do repositório `service-lp`** para dentro do `portfolio-v3`, refatorado para o design do site principal. Só em PT. Ver seção 6 |
| `/portfolio` e `/en` | Substituem `/projects`. Portfólio para recrutadores, com currículo, experiência e projetos |
| Stack e contato | **Mantidos**, com conteúdo atualizado |
| Largura | `max-w-2xl` → **`max-w-3xl`** |
| Tema | **Escuro por padrão + botão para o tema claro**, com a escolha salva |
| Redirecionamentos | Rotas antigas (`/pt/*`, `/projects`, `/blog/*`...) com 301 |

---

## 3. Rotas

### Novo mapa

| PT (padrão) | EN | Conteúdo |
| --- | --- | --- |
| `/` | — | Home: quem é + duas portas |
| `/servicos` | — | Serviços (só PT) |
| `/portfolio` | `/en` | Portfólio para recrutadores |
| `/stack` | `/en/stack` | Stack |
| `/contato` | `/en/contact` | Contato |
| `/404` | — | Página de erro (bilíngue) |

Para quem chega em inglês, **o site inteiro é a frente de recrutadores**: `/en` é o portfólio, e não existe versão em inglês dos serviços.

### Troca de idioma (PT / ENG)

Substitua a lógica de prefixo de `src/i18n/ui.ts` (`toPt`, `counterpart`) por um **mapa explícito**, porque as rotas deixam de ser simétricas:

```ts
export const routes = {
  pt: { home: '/', services: '/servicos', portfolio: '/portfolio', stack: '/stack', contact: '/contato' },
  en: { home: '/en', portfolio: '/en', stack: '/en/stack', contact: '/en/contact' },
} as const;

// Para onde o botão PT / ENG leva em cada página
export const languageSwitch: Record<string, string> = {
  '/': '/en',
  '/servicos': '/en',
  '/portfolio': '/en',
  '/stack': '/en/stack',
  '/contato': '/en/contact',
  '/en': '/portfolio',
  '/en/stack': '/stack',
  '/en/contact': '/contato',
};
```

### Menu

- **PT:** `portfólio · serviços · stack · contato` + botão de tema + `PT / ENG`
- **EN:** `portfolio · stack · contact` + botão de tema + `PT / ENG`
- **`/servicos` não aparece em nenhum lugar da versão em inglês**: nem no menu, nem no rodapé, nem em links do conteúdo. O serviço é para o público brasileiro.

### Redirecionamentos (301)

O deploy é no Cloudflare (`wrangler.jsonc`, assets estáticos). Use um arquivo **`public/_redirects`** para 301 de verdade, em vez de `redirects` do Astro (que gera páginas com meta refresh). Confirme na documentação atual do Cloudflare Workers Static Assets que `_redirects` é suportado; se não for, use `redirects` do Astro.

```
/pt                  /             301
/pt/                 /             301
/pt/projects         /portfolio    301
/pt/projects/        /portfolio    301
/pt/services         /servicos     301
/pt/services/        /servicos     301
/pt/stack            /stack        301
/pt/stack/           /stack        301
/pt/contact          /contato      301
/pt/contact/         /contato      301
/pt/blog/*           /             301
/projects            /en           301
/projects/           /en           301
/services            /servicos     301
/services/           /servicos     301
/contact             /en/contact   301
/contact/            /en/contact   301
/blog                /             301
/blog/*              /             301
```

Observação: a antiga `/stack` em inglês passa a ser a stack em português. Não há como redirecionar sem conflito, e isso é aceitável.

**Subdomínios** (configurar no painel da Cloudflare, fora do código): `servicos.samb.fyi` → `https://samb.fyi/servicos` e `links.samb.fyi` → `https://samb.fyi/` (a home já tem as duas portas, então serve como link da bio).

---

## 4. Layout e tema

### Largura

Em `src/layouts/Base.astro`, troque `max-w-2xl` por **`max-w-3xl`** no `<header>`, `<main>` e `<footer>`. Mantenha os parágrafos longos limitados em `max-w-[62ch]` para a leitura continuar confortável. Se `/servicos` ficar apertada com os três pacotes lado a lado, teste `max-w-4xl` só ali, mas prefira manter tudo igual.

### Tema escuro padrão + claro opcional

Hoje o tema escuro está fixo: `document.documentElement.dataset.theme = 'dark'` no `<head>` e as cores no `:root` de `global.css`. Mudanças:

1. **Tokens do tema claro** em `global.css`, mantendo o escuro como está:

   ```css
   :root[data-theme='light'] {
     --c-paper: #f6f5f1;
     --c-ink: #1a1a1a;
     --c-soft: #5a5a5a;
     --c-line: #dcdad4;
     --c-accent: oklch(48% 0.14 var(--h));
     --c-mark: oklch(91% 0.04 var(--h));
     color-scheme: light;
   }
   ```

   Ajuste os valores até o contraste ficar AA (texto `soft` sobre `paper`, accent sobre `paper`). Confira também o hover dos cartões de projeto, que usa `oklch(60% 0.15 var(--h))`.

2. **Script no `<head>`**, substituindo o atual, para não piscar o tema errado:

   ```html
   <script is:inline>
     document.documentElement.classList.add('js');
     let theme = 'dark';
     try { theme = localStorage.getItem('theme') || 'dark'; } catch {}
     document.documentElement.dataset.theme = theme;
   </script>
   ```

   O padrão é **sempre escuro**, mesmo que o sistema do visitante esteja no claro. O claro só aparece se o visitante escolher.

3. **Botão no header**, ao lado de `PT / ENG`, no mesmo estilo mono pequeno (`font-mono text-xs text-soft`). Sugestão de texto: `escuro / claro` em PT e `dark / light` em EN, com a opção ativa em negrito, igual ao seletor de idioma. Acessibilidade: `<button type="button">` com `aria-label` ("Mudar para o tema claro") e `aria-pressed`. Ao clicar: troca `data-theme`, salva em `localStorage` (dentro de `try/catch`) e atualiza `<meta name="theme-color">`.

4. **Sublinhados coloridos aleatórios:** as cores `#e9bc3f` e `#24d05a` podem ficar fracas no fundo claro. Defina versões mais escuras para o tema claro, ou leia as cores de variáveis CSS.

### Botões

Use o estilo de botão que já existe (`rounded-md border border-line px-4 py-2 font-bold hover:border-accent hover:text-accent`). Para a ação principal de cada página (WhatsApp em `/servicos`, currículo no portfólio), crie uma variante preenchida: `bg-ink text-paper`, com hover em `bg-accent`.

---

## 5. Página por página

### Home `/` (PT)

Mantenha a estrutura de `src/pages/pt/index.astro`, mova-a para `src/pages/index.astro` e faça estas mudanças:

1. Mantenha o coin flip, o nome e o subtítulo em itálico. Novo subtítulo:
   > Desenvolvedor backend / full-stack em Florianópolis. Construo APIs, sites e automações, do primeiro código ao deploy.
2. Um parágrafo curto:
   > Ajudo pequenos negócios a ter um site que traz clientes e a automatizar tarefas repetitivas. E procuro minha próxima vaga como desenvolvedor backend ou full-stack júnior.
3. **Dois botões lado a lado** (empilhados no mobile, largura total):
   - `quero um serviço →` → `/servicos`
   - `sou recrutador →` → `/portfolio`
   - Abaixo, em mono pequeno e com `lang="en"`: `recruiter? english version →` → `/en`
4. **Remova** o botão com emoji 👷‍♂️ e a seção de posts.
5. **Projetos em destaque:** os `featured`, ordenados por ano, usando `ProjectCard` com a descrição em PT. Link `ver portfólio completo` → `/portfolio`.

### Serviços `/servicos` (só PT)

Esta página vem da migração do `service-lp` (detalhes na **seção 6**). Ela substitui `src/pages/pt/services.astro` e `src/pages/services.astro`, que são apagadas.

A ordem das seções segue a LP atual, com uma seção nova de dúvidas:

1. **Hero:** título, subtítulo e botão principal **"conversar no whatsapp"**, com a nota mono "conversa inicial sem compromisso". Os mockups do `Hero.astro` da LP (chat, fluxo de automação e wireframe) podem ficar, redesenhados só com `border-line`, `text-soft` e `accent`, ou sair, se pesarem demais no estilo minimalista. Teste os dois e mostre ao Samuel.
2. **Marquee:** a faixa que corre na horizontal, sem os emojis, em `font-mono text-xs text-soft` com separador `///` ou `·`.
3. **Para quem é** (`PublicoAlvo`): lista com `border-b`.
4. **Como funciona** (`Processo`): três etapas numeradas em mono (`01`, `02`, `03`).
5. **Serviços** (`Servicos`): lista com `border-b`. Título à esquerda, preço em mono à direita, descrição em `text-soft`, itens inclusos e o link de WhatsApp de cada serviço (cada um com a sua mensagem pronta, como já é hoje).
6. **Pacotes e adicionais** (`Escopo`): Site Essencial e Site Profissional em caixas com borda (`md:grid-cols-2`, uma coluna no mobile), como na LP. A landing page continua listada em Serviços, com o preço, com preço grande, itens e o botão de WhatsApp com a mensagem do pacote. O "Site Profissional" leva o rótulo mono `mais completo` em `text-accent`. Os adicionais ficam em linhas tracejadas no estilo da stack (nome ··· preço). Abaixo, o parágrafo de condições (Anexo A).
7. **Sobre** (`Sobre`): curto, com link para `/portfolio`.
8. **Dúvidas (nova):** `<details>`/`<summary>` com `border-b`, texto no Anexo A.
9. **Contato** (`Contato`): a caixa no estilo "Como começar", com WhatsApp e e-mail.
10. **CTA fixo no mobile** (`StickyCta`): mantido, com o visual do site (`bg-paper`, `border-t border-line`, botão preenchido `bg-ink text-paper`).

**Os textos da LP são a fonte principal.** Use o Anexo A só para o que a LP não tem (dúvidas e o parágrafo de condições) e para conferir os preços.

### Portfólio `/portfolio` (PT) e `/en` (EN)

Substitui `projects.astro` nos dois idiomas. Crie **um componente compartilhado**, por exemplo `src/components/PortfolioPage.astro` com a prop `lang`, e duas páginas finas (`src/pages/portfolio.astro` e `src/pages/en/index.astro`). Isso evita que as versões PT e EN fiquem diferentes com o tempo.

Estrutura (texto no **Anexo B**):

1. **Header:**
   - Rótulo mono com um ponto em `accent`: `buscando vaga júnior · backend / full-stack` / `open to junior backend / full-stack roles`
   - `h1`: "Portfólio" / "Portfolio"
   - Cargo e localização
   - Resumo profissional
   - Linha de ações: **baixar currículo** (botão preenchido, PDF em `public/cv/`), LinkedIn, GitHub e e-mail
2. **Projetos:** todos os projetos com `ProjectCard`, os `featured` primeiro. Donut.c, Portfolio e Sales CRM Core aparecem depois, sob o subtítulo "outros projetos" / "other projects".
3. **Experiência:** lista com `border-b`. Cargo e empresa à esquerda, período em mono à direita e os bullets em `text-soft`.
4. **Formação e idiomas.**
5. **Stack resumida:** uma linha de tags (`bg-mark`, como no `ProjectCard`) e o link `ver stack completa →` para `/stack` ou `/en/stack`.
6. **Contato:** a caixa no estilo "Como começar", com e-mail, LinkedIn e currículo.

### Stack `/stack` e `/en/stack`

Mantenha o design. Mova `src/pages/pt/stack.astro` para `src/pages/stack.astro` e `src/pages/stack.astro` para `src/pages/en/stack.astro`. Atualize a lista para bater com o currículo: adicionar **Prisma, Drizzle, Express, Bun, Hono, Vitest, Docker Compose e JWT**, e conferir se Figma ainda faz sentido. Opcionalmente, agrupe por área (Backend, Frontend, Testes e DevOps, Ferramentas) com um subtítulo mono para cada grupo.

### Contato `/contato` e `/en/contact`

Mantenha o design e o botão de copiar e-mail.

- **PT:** adicione no topo uma seção "para serviços" com o WhatsApp, e depois "e-mail" e "redes" como estão hoje.
- **EN:** e-mail, redes e um link para baixar o currículo.
- Revise `SITE.socials`: o Twitter/X continua?

### 404

Uma página só, já que o Cloudflare serve um 404 único. Texto principal em PT e uma linha em EN, com links para `/` e `/en`.

---

## 6. Migração da `service-lp` para `/servicos`

O site de serviços vive hoje em outro repositório e em outro subdomínio. O objetivo é que ele **passe a existir só dentro do `portfolio-v3`**, com a cara do site principal.

### O que existe na `service-lp`

- Astro 7, **Tailwind 3** (`tailwind.config.ts`, `postcss.config.js`, `tailwindcss-animate`), tokens no padrão shadcn (`--background`, `--card`, `--highlight`...) em `src/styles/globals.css`, fonte JetBrains Mono e tema escuro fixo.
- `src/pages/index.astro` monta a página com os componentes: `Navbar`, `Hero`, `Marquee`, `PublicoAlvo`, `Processo`, `Servicos`, `Escopo`, `Sobre`, `Contato`, `Footer`, `StickyCta`, `ScrollReveal` e `CheckIcon`.
- `src/lib/site-config.ts` tem os preços (`prices`), os dados de contato e as **mensagens de WhatsApp por intenção** (`whatsappLink('landing')`, `whatsappLink('essential')`...). Isso é bom e deve ser mantido.
- Emojis como ícones em `Servicos`, `Escopo` e `Marquee`.
- `STYLE_GUIDE.md` está desatualizado: fala de Next.js, `next-themes` e outras fontes, que não existem no projeto. Ignore.
- `instrumentation-client.js` é um arquivo de uma plataforma externa que envia erros para `/__abacus/client-error`. **Não leve para o site principal.**
- `public/og-image.png`: imagem de compartilhamento da LP.

### Como migrar

1. **Leia a `service-lp` inteira antes de começar** (clone o repositório ao lado do `portfolio-v3`).
2. **Dados:** mova `prices`, as mensagens e `whatsappLink` para `src/config/services.ts` no `portfolio-v3`. Os dados de contato (e-mail e WhatsApp) ficam em `src/config/site.ts` e são importados de lá.
3. **Componentes:** copie para `src/components/servicos/` e **refatore** cada um:
   - Troque os tokens shadcn pelos tokens do site: `bg-background` → `bg-paper`, `text-foreground` → `text-ink`, `text-muted-foreground` → `text-soft`, `border-border` → `border-line`, `bg-card` → sem fundo ou `bg-mark` discreto.
   - **O amarelo sai.** A variável `--highlight` (`45 100% 62%`, usada nos CTAs e destaques de `Navbar`, `Hero`, `Marquee`, `PublicoAlvo`, `Processo`, `Servicos`, `Escopo`, `Contato` e `StickyCta`) é substituída pelo `accent` do site principal. Os botões principais usam a variante preenchida do site (`bg-ink text-paper`, hover em `bg-accent`). Nenhum amarelo deve sobrar.
   - Converta as classes do Tailwind 3 para o Tailwind 4 do `portfolio-v3`. Não adicione `tailwindcss-animate`, `postcss.config.js` nem `tailwind.config.ts`.
   - Fonte: use a iA Writer Mono do site, sem carregar a JetBrains Mono.
   - **Sem prazos de entrega.** Nenhum texto pode prometer duração de projeto ("em 48 horas", "em uma semana", "entrega rápida"). A palavra "prazo" pode aparecer só como algo combinado com o cliente, sem números (como já está em `Processo` e `Sobre`). "Carregamento rápido" pode ficar, porque fala da velocidade do site.
   - **Remova os emojis.** Use os padrões do site: marcadores em mono, `·`, números `01`, o ponto colorido do `ProjectCard`.
   - Remova cartões com fundo e sombra; prefira `border-b border-line` e caixas `rounded-lg border border-line`.
   - Largura: siga o `max-w-3xl` do site (a LP usa `max-w-[1200px]`). Só os pacotes podem usar um pouco mais, se precisarem.
   - Animações: troque o `ScrollReveal` da LP pelas classes `rise` e `reveal` que o site já tem.
   - **Não use** `Navbar` e `Footer` da LP. A página usa o `Base.astro` do site, com o menu e o rodapé normais.
4. **Página:** `src/pages/servicos.astro` usa `Base` e monta as seções na ordem da seção 5.
5. **Tema claro:** todos os componentes migrados precisam funcionar nos dois temas. Por isso a troca para os tokens do site é obrigatória: nenhuma cor fixa.
6. **SEO:** título e descrição de `siteConfig` da LP. Mova a `og-image.png` para `public/og-servicos.png` e use-a só nesta página (o `Base.astro` precisa aceitar uma prop `ogImage`).
7. **Depois do deploy** do site principal com `/servicos` funcionando:
   - Redirecionar `servicos.samb.fyi/*` → `https://samb.fyi/servicos` (301) no painel da Cloudflare.
   - Remover o deploy do worker `service-lp` na Cloudflare.
   - Arquivar o repositório `service-lp` no GitHub, com um aviso no README apontando para o `portfolio-v3`.
   - Esses três passos são do Samuel. **Não execute nada fora do repositório `portfolio-v3`.**

## 7. Conteúdo e dados

### Projetos (`src/content/projects/*.md`)

Hoje as descrições só existem em inglês, e as páginas em PT mostram texto em inglês. Ajuste o schema em `src/content.config.ts`:

```ts
schema: z.object({
  title: z.string(),
  description: z.string(),            // EN
  descriptionPt: z.string(),          // PT
  highlights: z.array(z.string()).default([]),    // EN, opcional
  highlightsPt: z.array(z.string()).default([]),  // PT, opcional
  status: z.enum(['active', 'planning']).optional(),
  url: z.url().optional(),
  repo: z.url().optional(),
  year: z.number(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  order: z.number().optional(),       // ordem manual na lista
}),
```

`ProjectCard` mostra `descriptionPt` quando `lang` começa com `pt`, e os `highlights` como uma lista curta em `text-soft`, quando houver. Um `status: planning` aparece como rótulo mono "em planejamento" / "in planning".

Projetos:

- **Destaques (`featured: true`, nesta ordem):** Sales CRM API, Link Shortener API, AI Resume Analyzer.
- **Outros:** Adler Catalog (**novo**, `status: planning`, repo `https://github.com/smkhb/adler-project`), Sales CRM Core, Donut.c, Portfolio.
- **Confirmar com o Samuel:** o `year` do Sales CRM API é 2025 no site e 2026 no currículo.
- As descrições e os highlights em PT e EN estão no **Anexo B**.

### Configuração (`src/config/site.ts`)

- `title` e `description` padrão em PT: "Samuel Bernardo — Desenvolvedor backend / full-stack".
- Adicionar `whatsapp: '5548984282011'` e `whatsappLabel: '(48) 98428-2011'`.
- Adicionar os caminhos dos currículos: `cv: { pt: '/cv/samuel-bernardo-cv-pt.pdf', en: '/cv/samuel-bernardo-cv-en.pdf' }`. Os PDFs serão colocados pelo Samuel em `public/cv/`.

### Textos da interface (`src/i18n/ui.ts`)

- `role`: PT "Desenvolvedor backend / full-stack", EN "Backend / Full-stack Developer" (aparece no hover da marca).
- `nav`: remover `blog` e `projects`, adicionar `portfolio`; `services` só em PT.
- Novos rótulos: tema (`escuro`, `claro` / `dark`, `light`), `baixar currículo` / `download resume`.

### Remover

- `src/pages/blog.astro`, `src/pages/blog/`, `src/pages/pt/blog/`
- `src/content/posts/` e as coleções `blog` e `blogPt` em `content.config.ts`
- `src/lib/dates.ts`, se nada mais usar
- `src/pages/pt/` inteira, depois de mover o que fica
- Os pares de blog em `astro.config.mjs`

---

## 8. SEO

- `Base.astro`: `lang` padrão passa a ser `pt-BR`.
- **Hreflang** só entre páginas equivalentes. Atualize `pairs` em `astro.config.mjs` e os `<link rel="alternate">` do `Base.astro`:
  - `/portfolio/` ↔ `/en/`
  - `/stack/` ↔ `/en/stack/`
  - `/contato/` ↔ `/en/contact/`
  - `x-default` → versão PT
  - `/` e `/servicos/` só em `pt-BR`, sem alternate.
- **`og.png`:** o `Base.astro` aponta para `/og.png`, mas o arquivo não existe em `public/`. Crie uma imagem 1200×630 no estilo do site (fundo escuro, nome e cargo em iA Writer Mono), ou remova as tags até ela existir.
- Títulos e descrições por página, em PT e EN.

---

## 8.1 Opcional: projetos puxados do GitHub

Só faça esta etapa se o Samuel pedir, **depois** do resto pronto.

Objetivo: não precisar atualizar os projetos à mão.

- **Busca no build, não no navegador.** Um loader de content collection do Astro chama a API do GitHub ao gerar o site (repositórios públicos de `smkhb`, filtrados por tópico). O site continua estático. Use um token em variável de ambiente (`GITHUB_TOKEN`, só leitura) para não esbarrar no limite da API, e falhe com uma mensagem clara se a API não responder.
- **O que entra:** repositórios com o tópico `portfolio`. Os que também têm o tópico `featured` são destaques.
- **Dados do GitHub:** nome, descrição (EN), tópicos (viram as tags), linguagem principal, link e data do último push.
- **Arquivo local opcional por projeto** (`src/content/projects/<repo>.md`) com `descriptionPt`, `highlights`, `highlightsPt`, `status` e `order`. Ele complementa os dados do GitHub; se não existir, vale só o que vem do GitHub.
- **Atualização automática:** uma GitHub Action agendada (por exemplo, uma vez por dia) dispara um novo build e deploy na Cloudflare. Configure os segredos pelo painel; não grave tokens no repositório.
- O Samuel precisa adicionar os tópicos `portfolio` e `featured` nos repositórios. Liste para ele quais devem receber cada tópico.

## 9. Ordem de trabalho

1. **Rotas e idiomas:** mapa em `ui.ts`, mover páginas (PT para a raiz, EN para `/en`), remover o blog, criar `_redirects`. Rodar `pnpm build` e conferir as rotas.
2. **Layout:** largura `max-w-3xl`, menu novo e tema claro com botão.
3. **Conteúdo:** schema dos projetos, descrições PT, `site.ts`.
4. **Home.**
5. **Portfólio** (componente compartilhado, PT e EN).
6. **Serviços:** migração da `service-lp` (seção 6).
7. **Stack, contato e 404.**
8. **SEO:** hreflang, sitemap e `og.png`.
9. **Verificação** (seção 10) e documentação em `docs/`.

Mostre o resultado ao Samuel ao fim das etapas 2, 4, 5 e 6, antes de seguir.

## 10. Critérios de pronto

- [ ] `pnpm build` sem erros e sem nenhuma página de blog em `dist/`.
- [ ] Todas as rotas da seção 3 existem, e o botão `PT / ENG` leva ao destino certo em cada página.
- [ ] Os redirects antigos funcionam (testar no `wrangler dev` ou depois do deploy).
- [ ] O tema abre escuro na primeira visita, a escolha de claro persiste ao recarregar e não há flash do tema errado.
- [ ] Contraste AA nos dois temas, incluindo `text-soft`, `accent` e os sublinhados.
- [ ] Botões da home funcionando e empilhados no mobile.
- [ ] Em `/servicos`, os preços são visíveis sem clicar em nada e todos os links de WhatsApp abrem com a mensagem certa de cada serviço ou pacote.
- [ ] Nenhum texto com prazo de entrega (horas, dias, semanas) em `/servicos`.
- [ ] Nenhum amarelo (`--highlight`) nem emoji, token shadcn (`bg-background`, `text-muted-foreground`, `highlight`...), JetBrains Mono ou `instrumentation-client.js` vindo da `service-lp`.
- [ ] Nenhum link para `/servicos` nas páginas em inglês.
- [ ] `/servicos` funciona nos dois temas e tem o mesmo menu e rodapé das outras páginas.
- [ ] `/portfolio` e `/en` com a mesma estrutura, currículo baixável e projetos com descrição no idioma certo.
- [ ] Sem scroll horizontal em 360px de largura.
- [ ] Animações respeitando `prefers-reduced-motion` (já existe, manter).
- [ ] `docs/MUDANCAS-REDESIGN.md` criado e `docs/DOCUMENTACAO.md` atualizado.

---

## Anexo A — Conteúdo de `/servicos` (PT)

> **Os textos da `service-lp` são a fonte principal.** Este anexo serve para o que a LP não tem (as **dúvidas** e o parágrafo de **condições**) e para conferir preços. Se houver diferença entre os dois, pergunte ao Samuel.

**Título:** Serviços

**Subtítulo:** Sites, landing pages, chatbots e automações para pequenos negócios e profissionais. Você fala direto comigo, do começo ao fim.

**Mensagem padrão do WhatsApp:** "Olá, Samuel! Vim pelo site e quero conversar sobre um projeto."

### Para quem é

- **Profissionais autônomos:** para quem quer apresentar o próprio trabalho e facilitar o primeiro contato com novos clientes.
- **Pequenos negócios locais:** para quem quer ser encontrado no Google, passar mais confiança e atender mais rápido.
- **Prestadores de serviço:** para quem precisa captar contatos, automatizar tarefas repetitivas ou melhorar uma solução que já usa.

### Serviços

| Serviço | Preço | Descrição | Inclui |
| --- | --- | --- | --- |
| Sites institucionais | a partir de R$ 897 | Um site para apresentar seu negócio, com design sob medida e páginas organizadas. | Design responsivo sob medida · pacotes de até 3 ou 5 páginas · botão de WhatsApp e formulário de contato · SEO técnico básico |
| Landing pages | a partir de R$ 497 | Uma página única focada em um objetivo: vender um serviço, divulgar um evento ou captar contatos. | Página única responsiva · layout sob medida · WhatsApp ou formulário simples · SEO técnico básico e 1 rodada de ajustes |
| Chatbots e atendimento inteligente | orçamento personalizado | Um assistente que responde dúvidas frequentes, organiza contatos, qualifica clientes e passa a conversa para você quando precisa. | Respostas automáticas · organização e qualificação de contatos · transferência para atendimento humano |
| Automações e integrações com IA | orçamento personalizado | Conecto as ferramentas que você já usa para que tarefas repetitivas aconteçam sozinhas e a informação fique organizada. | Integração entre sistemas e planilhas · fluxos automáticos de pedidos, cadastros e avisos · IA onde ela realmente ajuda |
| Manutenção e consultoria | orçamento personalizado | Correção de problemas, melhorias em sites e sistemas existentes e orientação técnica para decidir o próximo passo. | Correção de erros e lentidão · melhorias em projetos existentes · orientação técnica |

### Pacotes

**Landing Page** — a partir de **R$ 497**
1 página responsiva · layout sob medida simples · WhatsApp ou formulário · SEO técnico básico · 1 rodada de ajustes.
*Textos fornecidos por você. Copywriting completo, integrações avançadas e animações elaboradas são orçados à parte.*

**Site Essencial** — a partir de **R$ 897**
Até 3 páginas · layout sob medida e responsivo · botão de WhatsApp · formulário de contato · SEO técnico básico · 1 rodada de ajustes.

**Site Profissional** — a partir de **R$ 1.297** *(mais completo)*
Até 5 páginas · design sob medida e responsivo · navegação organizada · botão de WhatsApp e formulário · SEO técnico básico · ajuda para organizar o conteúdo · até 2 rodadas de ajustes.

### Adicionais

- Blog pronto para publicar: + R$ 497
- Loja virtual, área de login, sistema ou mais de 10 páginas: + R$ 997
- SaaS, integrações e projetos maiores: sob consulta

### Condições

Os preços são valores de partida e podem variar conforme o escopo. Pagamento: 50% no início e 50% na entrega. Domínio, hospedagem, manutenção recorrente e serviços de terceiros não estão inclusos.

### Como funciona

1. **Conversa:** entendo seu objetivo, seu público e as ferramentas que você já usa. Sem formulário longo.
2. **Proposta:** proponho a solução e combinamos escopo, prazo e preço antes de começar.
3. **Construção e entrega:** construo ou ajusto a solução, testo tudo e explico como usar.

### Dúvidas

- **Quanto custa?** Os preços da página são valores de partida. O valor final depende do escopo, e você recebe a proposta fechada antes de começar.
- **Como funciona o pagamento?** 50% no início do projeto e 50% na entrega.
- **Domínio e hospedagem estão inclusos?** Não. Domínio, hospedagem e serviços de terceiros são contratados à parte, no seu nome.
- **Preciso ter os textos e as fotos prontos?** Na landing page, o conteúdo é fornecido por você. No Site Profissional, eu te ajudo a organizar o conteúdo. Copywriting completo é orçado à parte.
- **E depois que o site fica pronto?** Eu explico como usar tudo na entrega. Manutenção recorrente e melhorias futuras podem ser contratadas à parte.

### Como começar

Me chame no WhatsApp **(48) 98428-2011** ou escreva para **hello@samb.fyi** contando o que você precisa. Eu respondo com perguntas, um prazo e um preço.

---

## Anexo B — Conteúdo do portfólio (PT / EN)

### Header

| | PT | EN |
| --- | --- | --- |
| Rótulo | buscando vaga júnior · backend / full-stack | open to junior backend / full-stack roles |
| Cargo | Desenvolvedor Backend / Full-stack | Backend / Full-stack Developer |
| Local | Florianópolis, SC · aberto a vagas remotas | Florianópolis, Brazil · open to remote |

**Resumo PT:** Desenvolvedor full-stack com foco em backend, formado em Análise e Desenvolvimento de Sistemas. Construo APIs testadas com Node.js, TypeScript, NestJS e PostgreSQL, usando Clean Architecture e DDD. Trabalho com desenvolvimento web desde 2023, incluindo trabalho remoto com equipes dos EUA, em inglês.

**Resumo EN:** Backend-focused full-stack developer with a degree in Systems Analysis and Development. I build tested APIs with Node.js, TypeScript, NestJS and PostgreSQL, using Clean Architecture and DDD. Working in web development since 2023, including remote work with US-based teams in English.

> Confirmar com o Samuel se o resumo deve bater exatamente com a versão final do currículo.

### Projetos — descrições em PT

| Projeto | `descriptionPt` |
| --- | --- |
| Sales CRM API | API REST em NestJS para um CRM de vendas, com DDD e Clean Architecture: vendedores, clientes e avisos de negócios de alto valor. |
| Link Shortener API | API REST para criar e gerenciar links curtos, com autenticação JWT, refresh token, redefinição de senha por e-mail e contador de visitas. |
| AI Resume Analyzer | Aplicação self-hosted que compara um currículo em PDF com a descrição de uma vaga e devolve um score ATS com feedback estruturado. |
| Adler Catalog | Catálogo bibliográfico das listas de leitura de "How to Read a Book". O projeto começa pela documentação: visão de produto, requisitos e modelo de dados. |
| Sales CRM Core | Núcleo de domínio e aplicação de um CRM de vendas, sem framework: entidades, casos de uso e eventos de domínio em TypeScript. |
| Donut.c | Um donut 3D girando em C puro, desenhado com caracteres ASCII no terminal. |
| Portfolio | Este site: Astro, TypeScript e Tailwind, publicado como arquivos estáticos na Cloudflare. |

`description` (EN) do Adler Catalog: Bibliographic catalog of the reading lists in "How to Read a Book". The project starts from documentation: product vision, requirements and data model. (Tags: `product-design`, `postgresql`, `dbml`.)

### Projetos — highlights

**Sales CRM API**
- PT: DDD e Clean Architecture, com regras de negócio isoladas do framework · autenticação JWT com perfis de vendedor e gerente · eventos de domínio com notificações · testes unitários e e2e, documentação Swagger
- EN: DDD and Clean Architecture, with business rules independent of the framework · JWT auth with salesperson and manager roles · domain events with notifications · unit and e2e tests, Swagger docs

**Link Shortener API**
- PT: access token e refresh token em cookie httpOnly · redefinição de senha por e-mail com token de uso único · rate limiting, paginação, busca e contador de visitas · testes de integração com banco separado
- EN: access token plus refresh token in an httpOnly cookie · password reset by email with a single-use token · rate limiting, pagination, search and visit counters · integration tests against a separate database

**AI Resume Analyzer**
- PT: extração de texto do PDF e análise com Gemini · histórico salvo em SQLite nativo do Bun · painel com o currículo lado a lado com as notas
- EN: PDF text extraction and analysis with Gemini · history stored with Bun's native SQLite · dashboard showing the resume side by side with scores

**Adler Catalog**
- PT: requisitos e regras de negócio com IDs rastreáveis · trade-offs documentados · modelo de dados em PostgreSQL
- EN: requirements and business rules with traceable IDs · documented trade-offs · PostgreSQL data model

### Experiência

**Email Campaign Manager · Raincloud Media** — mai/2025 – atual · May 2025 – Present
- PT: Desenvolvo templates de e-mail em HTML e CSS e monto campanhas em Mailchimp, Salesforce Marketing Cloud e Stripo, com testes entre clientes de e-mail e análise de métricas.
- EN: Build HTML and CSS email templates and set up campaigns in Mailchimp, Salesforce Marketing Cloud and Stripo, testing across email clients and reporting on metrics.

**Desenvolvedor Front-end e Back-end · InfityWorks** — fev/2025 – mai/2025 · Feb 2025 – May 2025
- PT: Desenvolvi funcionalidades backend com Node.js, TypeScript, NestJS e Prisma, seguindo Clean Architecture com módulos, controllers e casos de uso. · Construí páginas com React, Next.js e TailwindCSS integradas a APIs REST, incluindo formulários com React Hook Form. · Participei da reestruturação de um e-commerce e da sua integração com a API, e de code reviews.
- EN: Built backend features with Node.js, TypeScript, NestJS and Prisma, following Clean Architecture with modules, controllers and use cases. · Built React, Next.js and TailwindCSS pages connected to REST APIs, including React Hook Form forms. · Helped restructure an e-commerce project and its API integration; took part in code reviews.

**Desenvolvedor Web · Splendor Creative Solutions** — jul/2023 – out/2024 · Jul 2023 – Oct 2024
- PT: Gerenciei servidores de sites de clientes (performance, backups e manutenção) e fiz migrações entre servidores na Hostinger. · Desenvolvi páginas responsivas em WordPress e Elementor com HTML, CSS e JavaScript, otimizadas para SEO.
- EN: Managed client website servers (performance, backups and maintenance) and migrated sites between Hostinger servers. · Built responsive WordPress and Elementor pages with HTML, CSS and JavaScript, optimized for SEO.

### Formação e idiomas

- **PT:** Tecnólogo em Análise e Desenvolvimento de Sistemas · Descomplica Faculdade Digital · jan/2023 – jul/2025
- **EN:** Associate's Degree in Systems Analysis and Development · Descomplica Faculdade Digital · Jan 2023 – Jul 2025
- **Idiomas / Languages:** Português (nativo) · Inglês (fluente) / Portuguese (native) · English (fluent)

### Stack resumida (tags)

Node.js · TypeScript · NestJS · Fastify · Express · Bun · Hono · Prisma · Drizzle · PostgreSQL · Zod · JWT · React · Next.js · Astro · Tailwind CSS · Vitest · Docker · GitHub Actions · Cloudflare
