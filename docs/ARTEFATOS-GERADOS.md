# Artefatos gerados: inventário

Não edite à mão o que está nesta página. Mude a fonte e rode o gerador.
O hook `scripts/guard-protected-files.mjs` avisa o agente. Quem garante é o `--check` de cada gerador no Quality Gate.

## Arquivos 100% gerados (o hook bloqueia)

| Arquivo | Gerador | Fonte |
| :-- | :-- | :-- |
| `src/en/**`, `public/en/**` | `npm run i18n:sync` ou workflow `i18n-sync` | páginas e textos em português |
| `src/videos/**`, `public/videos/**`, `src/videos.html`, `public/videos.md` | `gen-videos.mjs` | `content/videos/*.md` |
| `src/temas/**`, `public/temas/**` | `gen-videos.mjs` | `content/temas.yml` |
| `src/busca.html`, `public/busca/*.json` | `gen-busca.mjs` | páginas, YAML e vídeos |
| `public/catalogo.md` | `gen-catalogo.mjs` | `specs/ecosystem.nav.yaml` |
| `public/index.md` | `home/gen-home.mjs` | `cv.json`, YAML e `scripts/home/home.data.mjs` |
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
