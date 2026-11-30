# Documentação — Portfolio v3

Site pessoal de Samuel Bernardo (https://samb.fyi): estático, tema escuro por padrão com opção clara, feito com Astro 7, TypeScript e Tailwind CSS 4. Idiomas: português na raiz e inglês em `/en`.

## Requisitos e comandos

- Node >= 22.23.4 e pnpm.

| Comando | Ação |
| --- | --- |
| `pnpm install` | Instala dependências |
| `pnpm dev` | Servidor de desenvolvimento em `localhost:4321` |
| `pnpm build` | Gera o site estático em `./dist/` |
| `pnpm preview` | Serve o build localmente |
| `pnpm og` | Regenera `public/og.png` e `public/og-en.png` |

## Estrutura

```
src/
  config/site.ts         nome, título, e-mail, redes e currículos
  config/services.ts     preços, mensagens de WhatsApp e whatsappLink(intent)
  content.config.ts      coleção projects e schema
  content/projects/      projetos em Markdown
  components/            ProjectCard.astro, PortfolioPage.astro
  components/servicos/   seções de /servicos
  i18n/ui.ts             textos da interface (pt/en), routes e languageSwitch
  i18n/alternates.ts     pares de hreflang
  layouts/Base.astro     header, nav, troca de idioma, footer, SEO
  lib/projects.ts        ordenação dos projetos
  pages/                 páginas em português na raiz, mais 404
  pages/en/              páginas em inglês (/en, /en/stack, /en/contact)
  styles/global.css      tokens de design (cores, fonte, animações)
scripts/og.mjs           gera as imagens de compartilhamento
docs/                    documentação do projeto
public/                  profile.jpeg, favicon.svg, og*.png, cv/, _redirects, robots.txt
astro.config.mjs         site, sitemap e pares de hreflang
wrangler.jsonc           deploy no Cloudflare (assets estáticos)
```

## Idiomas

- Português fica nas URLs da raiz: `/`, `/servicos`, `/portfolio`, `/stack`, `/contato`.
- Inglês fica em `/en`: `/en`, `/en/stack`, `/en/contact`.
- `/en` é o portfólio em inglês, não uma home separada. Não existe versão em inglês de `/servicos`.
- O botão `PT / ENG` no header leva à mesma página no outro idioma. Em `/servicos`, que não tem par, leva a `/en`.
- Os textos fixos da interface (nav, skip link, cargo no header, "Feito com" no rodapé) ficam em `src/i18n/ui.ts`, nos objetos `en` e `pt`.
- Os itens do menu estão em `Base.astro` (array `nav`), com a chave de tradução em `ui.ts`. Para remover um item do menu, tire-o desse array.
- Cada página tem `lang` no `<html>` (`pt-BR` ou `en`) e o layout monta os `<link rel="alternate">` a partir de `src/i18n/alternates.ts`.

### Traduzir uma página nova

1. Crie a versão em português em `src/pages/`, com `<Base lang="pt-BR">`.
2. Crie a versão em inglês com o caminho equivalente em `src/pages/en/`, com `<Base lang="en">`.
3. Adicione o par de URLs em `src/i18n/alternates.ts` e no array `pairs` de `astro.config.mjs`, com barra final, para o `<head>` e o sitemap gerarem o `hreflang`.
4. Adicione a rota em `routes` e em `languageSwitch`, em `src/i18n/ui.ts`.

## Onde editar

| O quê | Onde |
| --- | --- |
| Nome, e-mail, redes, currículos | `src/config/site.ts` |
| Preços, mensagens de WhatsApp | `src/config/services.ts` |
| Itens e rótulos do menu | `src/layouts/Base.astro` (array `nav`) e `src/i18n/ui.ts` |
| Textos fixos da interface | `src/i18n/ui.ts` |
| Home | `src/pages/index.astro` |
| Serviços | `src/pages/servicos.astro` e `src/components/servicos/*` |
| Portfólio (PT e EN) | `src/components/PortfolioPage.astro` |
| Stack | `src/pages/stack.astro` e `src/pages/en/stack.astro` |
| Contato | `src/pages/contato.astro` e `src/pages/en/contact.astro` |
| Cores e fonte | `src/styles/global.css` (variáveis em `:root`) |
| Imagens de compartilhamento | `scripts/og.mjs`, rodando `pnpm og` |

## Conteúdo

### Projeto

Crie `src/content/projects/nome.md` com `title`, `description`, `year` (obrigatórios) e opcionais `descriptionPt`, `highlights`, `highlightsPt`, `status` (`active` ou `planning`), `url`, `repo`, `tags`, `featured` e `order`. As URLs são validadas como `z.url()`.

`title`, `description` e `tags` são compartilhados e ficam em inglês. `/portfolio` mostra `descriptionPt` e `highlightsPt`; `/en` mostra `description` e `highlights`. A ordem vem de `order` (sem `order` vai para o fim) e `featured` separa os destaques.

### Serviços

Os textos ficam nos componentes de `src/components/servicos/`. Preços e mensagens de WhatsApp ficam em `src/config/services.ts`; cada serviço e cada pacote tem uma intenção própria, e `whatsappLink(intent)` monta o link `wa.me` com o texto certo.

## Tema

- `:root` define o tema escuro; `:root[data-theme='light']` sobrescreve os tokens.
- Um script inline no `<head>` de `Base.astro` lê `localStorage.theme` antes da primeira pintura e grava `data-theme` no `<html>`, então não há flash do tema errado.
- O botão `#theme-toggle` alterna e persiste a escolha. Sem escolha salva, abre escuro.

## SEO

- `site` definido em `astro.config.mjs`; sitemap via `@astrojs/sitemap`, com `xhtml:link` de alternates a partir do array `pairs`.
- `Base.astro` cuida de canonical, hreflang, Open Graph e Twitter cards. Só páginas com par recebem `alternate`; `/` e `/servicos/` ficam só em `pt-BR`.
- `og.png` é usado nas páginas em português e `og-en.png` nas páginas em inglês.
- A 404 usa `noindex` e não emite hreflang.
- `public/robots.txt` libera a indexação.

## Redirects

`public/_redirects` é copiado para `dist/` e lido pelo Cloudflare Workers Static Assets. Regras atuais: `/pt` e `/pt/*` para a raiz, `/projects` para `/portfolio`, `/services` para `/servicos`, `/contact` para `/contato`, `/blog` e `/blog/*` para a raiz, com as variantes `/pt/...`.

## Deploy

O build é 100% estático (`dist/`). O `wrangler.jsonc` publica `./dist` como Workers static assets, com `404-page` para rotas inexistentes. `pnpm build && npx wrangler deploy`.

## Observações

- O `README.md` (em inglês) descreve o mesmo projeto para quem chega pelo GitHub.
- A descrição dos cards de projeto e a bio em português são textos próprios; não há tradução automática.
- O histórico do redesign está em `docs/MUDANCAS-REDESIGN.md`; o brief original, em `docs/REDESIGN.md`.
