---
name: new-page
description: Use quando o Issei pedir uma página nova em src/*.html (artigo, estudo, proposta ou área de conteúdo).
disable-model-invocation: true
---

# new-page — criar uma página

A lista de conteúdos do site é o YAML. O catálogo, o cabeçalho, a busca, os temas e os arquivos para agentes saem dele por gerador. Você escreve a página, o nó do YAML e a entrada de SEO; os geradores escrevem o resto.

Leia antes [`AGENTS.md`](../../../AGENTS.md) e [`mauricio-site-patterns`](../mauricio-site-patterns/SKILL.md).
**Referência completa:** a página do Rattle: `docs/specs/pages/rattle-verificacao-formal/SPEC.md`, `src/rattle-verificacao-formal.html`, o CSS e o JS de mesmo nome e `tests/rattle-verificacao-formal.spec.js`.

## 1. Spec e decisões do Issei

Preencha `docs/specs/PAGE_SPEC_TEMPLATE.md` em `docs/specs/pages/<slug>/SPEC.md`.
São do Issei: slug, título, pilar, natureza e temas (1 a 3). Os valores aceitos estão em `specs/ecosystem.nav.yaml` (`natureza`, `temas`). Se faltar algum, proponha um valor na spec e pergunte.

O texto-fonte do artigo fica em `content/artigos/<slug>.md`, sem alteração.

## 2. A página

Crie `src/<slug>.html` e `src/<slug>.css`, com prefixo de classe próprio. O Vite acha o arquivo sozinho.

| Parte | Como |
| :-- | :-- |
| `<title>` e description | autorais: 10 a 60 e 50 a 160 caracteres |
| Canonical, Open Graph, JSON-LD | bloco `AEO`, escrito pelo gerador a partir de `scripts/seo/pages.mjs` |
| Cabeçalho | marcadores `SITE-HEADER-CSS` no `<head>` e `SITE-HEADER` no `<body>`; o gerador preenche |
| Natureza | marcadores `NATUREZA` logo antes do `<h1>` |
| Continuação | marcadores `CONTINUACAO` no fim do `<main>` |
| Estrutura | link para pular ao conteúdo, um `<main>`, um `<h1>` |
| Consentimento | copie da referência o script `consent-default-inline`, antes de qualquer tag |
| Movimento | respeite `prefers-reduced-motion` |
| Texto em figura | HTML, não `<svg>`: o tradutor não lê texto dentro de SVG |

## 3. Os dados

1. `scripts/seo/pages.mjs`: entrada da página.
2. `specs/ecosystem.nav.yaml`: nó com todos os campos (o cabeçalho do arquivo explica cada um), slug em `pillars[].nodes` e novo `meta.version` com uma linha de histórico. Nó novo é versão *minor*.

## 4. Os geradores, nesta ordem

```bash
node scripts/seo/build-aeo.mjs <slug> --md   # só o slug novo: sem argumento ele reescreve 30 páginas
node scripts/seo/gen-og.mjs <slug>           # imagem de compartilhamento
node scripts/gen-catalogo.mjs
node scripts/gen-cabecalho.mjs
node scripts/gen-natureza.mjs
node scripts/gen-continuacao.mjs
node scripts/gen-videos.mjs                  # páginas de tema
node scripts/gen-hub-data.mjs
node scripts/home/gen-home.mjs
node scripts/gen-busca.mjs
node scripts/gen-llms.mjs
```

Os `gen-*` de conteúdo aceitam `--check`, e o gate cobra todos. O `gen-og.mjs` precisa do Chromium do Playwright: se ele não abrir na sua máquina, declare a imagem como pendência no PR.

## 5. O teste

`tests/<slug>.spec.js`, a partir do teste da referência. O mínimo: resposta 200, um `<h1>`, canonical, axe sem violação grave (`tests/_helpers/axe.js`), sem rolagem horizontal a 320 px. Acrescente um teste para cada promessa da spec.

## 6. Tradução e PR

1. `npm run gate -- --paginas <slug>`.
2. Commit `feat: …`. Sem o Argos na máquina, ponha `[i18n-sync]` na mensagem, envie a branch, espere o workflow e rode `git pull`.
3. Rode a skill [`ship-page`](../ship-page/SKILL.md).

## Erros comuns

| Erro | Efeito |
| :-- | :-- |
| Escrever o cartão em `src/catalogo.html` | O gerador apaga; o hook bloqueia |
| Mudar o YAML sem mudar `meta.version` | O teste do esquema reprova |
| Abrir o PR antes dos espelhos | O gate não roda sobre o commit do robô |
| Mudar interface sem atualizar o `REPORT.md` | O gate estático acusa relatório vencido |
