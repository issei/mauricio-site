---
name: mauricio-site-patterns
description: Use before creating or changing any code, page or style in the mauricio-site repository. Architecture, conventions, design system, tests and CV data.
version: 2.0.0
---

# Mauricio Site — padrões de código

Entrada e limites: `AGENTS.md`. Índice da documentação: `docs/README.md`.

## Arquitetura

- **MPA.** Cada página autoral é um `src/<slug>.html`. O `vite.config.js` acha as páginas sozinho.
- **Conteúdo no HTML.** Geradores gravam o conteúdo antes do build. Não busque dado em tempo de execução para mostrar texto.
- **Fonte única.** Cada fato tem um dono:

| Dado | Fonte | Quem usa |
| :-- | :-- | :-- |
| Lista de conteúdos, pilares, natureza, temas | `specs/ecosystem.nav.yaml` | catálogo, cabeçalho, busca, feed, `llms.txt` |
| Currículo | `public/cv.json` | home, `src/curriculo.html`, JSON-LD |
| Título, descrição e dados estruturados | `scripts/seo/pages.mjs` | bloco `AEO` das páginas |
| Vídeos e temas | `content/videos/`, `content/temas.yml` | `src/videos/`, `src/temas/` |
| Artigos | `content/artigos/` | página do artigo; o teste compara o texto |

- **Gerado não se edita.** Todo gerador tem `--check`. Lista: `docs/ARTEFATOS-GERADOS.md`.
- **Dois idiomas.** Português é a fonte. `/en/` é gerado por tradutor local, sem LLM.
- **Borda.** Uma CloudFront Function (`infra/cloudfront-functions/viewer-request.js`) resolve URL sem `.html` e serve o gêmeo `.md` para `Accept: text/markdown`.

## CSS

- Tailwind v4 é **por página**: cada página importa a própria folha, com `@import "tailwindcss"` quando precisa. Não há folha global nem `tailwind.config.js`.
- Prefixo próprio por página (`.ra-`, `.ec-`), com as cores no `:root` da folha.
- Dark Tech, resumo do `docs/specs/STYLE_GUIDE.md`:

| Papel | Valor |
| :-- | :-- |
| Fundo / superfície / borda | `#0d1117` / `#161b22` / `#30363d` |
| Texto / título / texto de apoio | `#c9d1d9` / `#ffffff` / `#99a1af` |
| Link e texto azul | `#58a6ff` |
| Acento, só em fundo, borda e ícone | `#007bff`, `#8a2be2` |

- Fonte Inter. Fundo sempre escuro.
- Home, Carreira e Apresentação têm paleta própria por decisão registrada (`AGENTS.md`, "Famílias visuais").

## JavaScript

- Módulos ES6, sem framework. Estado no módulo, sem loja global.
- Separe a regra da tela: função pura em módulo próprio, testada com `node:test`.
- A página funciona sem JavaScript no que é leitura e navegação.
- Comentário explica o motivo, não a linha.

## Testes

| Tipo | Onde | Quando |
| :-- | :-- | :-- |
| Invariante, regra pura, gerador | `tests/<nome>.test.mjs` (`node:test`) | sempre que der |
| Página: carga, comportamento, axe | `tests/<slug>.spec.js` (Playwright) | toda página |

Derive a expectativa da fonte (YAML, `cv.json`), não de um número fixo. Detalhes: `docs/specs/TESTING_GUIDE.md`.

## Mudou isto, confira aquilo

| Mudança | Também |
| :-- | :-- |
| `src/<slug>.html` | teste da página, gêmeo `.md`, espelho `/en/`, `REPORT.md` se a interface mudou |
| `specs/ecosystem.nav.yaml` | `meta.version` e os geradores (skill `new-page`, passo 4) |
| `public/cv.json` | `node scripts/gen-portfolio.mjs`, `node scripts/home/gen-home.mjs`, `node scripts/gen-llms.mjs`, espelho `/en/` |
| `scripts/deploy/`, `.github/workflows/deploy.yml` | `tests/deploy.test.mjs`, `docs/specs/CICD_OIDC.md` |
| `infra/cloudfront-functions/viewer-request.js` | `tests/cloudfront-viewer-request.test.js` |
| Esta skill | cópia em `public/.well-known/agent-skills/` e o `digest` do índice |

## Commits

Conventional Commits em português: `feat`, `fix`, `docs`, `content`, `test`, `ci`. Branch e PR; o merge na `main` publica.
