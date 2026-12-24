# Artefatos gerados: inventário

Não edite à mão o que está nesta página. Mude a fonte e rode os geradores:

```bash
npm run gen         # grava todos, na ordem certa, e confere no fim
npm run gen:check   # não grava; lista tudo o que está fora de sincronia
```

A ordem e o motivo de cada dependência estão em `scripts/gerar.mjs`, a lista única que o Quality Gate também usa.
O hook `scripts/guard-protected-files.mjs` avisa o agente. Quem garante é o `gen:check` no gate.

**Fora do `gen`:** a tradução (`npm run i18n:sync`) e as imagens de compartilhamento (`scripts/seo/gen-og.mjs`, que abre um navegador e não tem conferência).
Se o português mudou, a ordem é `gen`, tradução e `gen` de novo: a busca e o feed em inglês leem os espelhos.

## Arquivos 100% gerados (o hook bloqueia)

| Arquivo | Gerador | Fonte |
| :-- | :-- | :-- |
| `src/en/**`, `public/en/**` | `npm run i18n:sync` ou workflow `i18n-sync` | páginas e textos em português |
| `src/videos/**`, `public/videos/**`, `src/videos.html`, `public/videos.md` | `gen-videos.mjs` | `content/videos/*.md` |
| `src/temas/**`, `public/temas/**` | `gen-videos.mjs` | `content/temas.yml` |
| `src/busca.html`, `public/busca/*.json` | `gen-busca.mjs` | páginas, YAML e vídeos |
| `public/catalogo.md` | `gen-catalogo.mjs` | `specs/ecosystem.nav.yaml` (conteúdos e trilhas) e, nos recentes, `content/videos/` |
| `public/index.md` | `home/gen-home.mjs` | `cv.json`, YAML, `scripts/home/home.data.mjs` e os recentes por data (`scripts/catalogo/metadados.mjs`) |
| `public/<slug>.md` das páginas de `scripts/seo/pages.mjs` | `seo/build-aeo.mjs` | `<main>` da página e `pages.mjs` |
| `public/curriculo.md` | `gen-portfolio.mjs` | `cv.json` |
| `public/img/**` com variante de tamanho | `gen-imagens.mjs` | `assets-fonte/` e imagens de compartilhamento |
| `public/llms.txt`, `public/llms-full.txt` | `gen-llms.mjs` | `cv.json`, YAML e textos públicos |
| `public/feed.xml` | `gen-feed.mjs` | vídeos e páginas do catálogo |
| `src/js/apresentacao/hub-data.js` | `gen-hub-data.mjs` | ver o cabeçalho do gerador |
| `dist/**` | `npm run build` | `src/`, `public/` |

## Arquivos com blocos gerados (o hook permite)

O texto entre marcadores é gerado. O resto do arquivo é autoral.

| Bloco | Onde | Gerador |
| :-- | :-- | :-- |
| `CATALOGO:*` | `src/catalogo.html` | `gen-catalogo.mjs` |
| `SITE-HEADER*` | todas as páginas | `gen-cabecalho.mjs` |
| `HM:*` | `src/index.html` | `home/gen-home.mjs` |
| `PF:*` | `src/curriculo.html` | `gen-portfolio.mjs` |
| `EDITORIAL:*`, natureza, continuação | páginas do catálogo | `gen-editorial.mjs`, `gen-natureza.mjs`, `gen-continuacao.mjs` |
| `AEO:*`, `AEO-BODY:*` | páginas de `scripts/seo/pages.mjs` | `seo/build-aeo.mjs` |
| `AP-HUB:*` e contador de specs | `src/apresentacao.html` | `gen-hub-data.mjs`, `gen-hero-counter.mjs` |
| carga assíncrona de fontes e ícones | `<head>` das páginas | `optimize-critical-path.mjs` |
