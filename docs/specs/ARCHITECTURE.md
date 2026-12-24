# Arquitetura do site

**Revisão:** 24/12/2026. A versão anterior descrevia o currículo carregado no navegador, que não existe mais ([arquivo](../arquivo/README.md)).

O site é um **MPA**: várias páginas HTML estáticas, geradas pelo Vite e servidas por S3 e CloudFront.
O conteúdo está no HTML. O JavaScript acrescenta interação e não é necessário para ler.

---

## Fluxo do conteúdo

```
Fontes                          Geradores (com --check)        Páginas e arquivos públicos
─────────────────────────       ───────────────────────        ───────────────────────────
src/*.html (texto autoral)  ─────────────────────────────────► src/*.html
specs/ecosystem.nav.yaml    ──► catálogo, cabeçalho,       ──► catálogo, blocos nas páginas,
                                natureza, continuação,         busca, llms.txt, feed
                                busca, llms, feed
public/cv.json              ──► gen-portfolio, gen-home    ──► curriculo.html, index.html
content/videos, temas.yml   ──► gen-videos                 ──► src/videos/, src/temas/
scripts/seo/pages.mjs       ──► build-aeo                  ──► bloco AEO e gêmeo .md
tudo em português           ──► sync-i18n (Argos)          ──► src/en/, public/en/
                                        │
                                        ▼
                      vite build ──► dist/ ──► S3 ──► CloudFront + função de borda
```

O inventário completo, com a fonte de cada arquivo, está em [`ARTEFATOS-GERADOS.md`](../ARTEFATOS-GERADOS.md).

## Partes

| Parte | Onde | Papel |
| :-- | :-- | :-- |
| Páginas | `src/*.html`, com CSS e JS de mesmo nome | Uma página, um arquivo. O `vite.config.js` acha todas |
| Plugins do build | `vite.config.js` | Injetam em toda página: WebMCP, `hreflang`, link do feed, foco visível |
| Lista de conteúdos | `specs/ecosystem.nav.yaml` | Pilares, natureza, temas e relações ([`ECOSYSTEM.md`](../../ECOSYSTEM.md)) |
| Função de borda | `infra/cloudfront-functions/viewer-request.js` | URL sem `.html`, gêmeo `.md` para `Accept: text/markdown` e rotas de descoberta |
| Geração | `scripts/gerar.mjs` | Lista única dos geradores e da ordem entre eles (`npm run gen`, [`ARTEFATOS-GERADOS.md`](../ARTEFATOS-GERADOS.md)) |
| Gate | `scripts/quality-gate.mjs` | Confere build, gerados, espelhos, links, testes e acessibilidade ([`TESTING_GUIDE.md`](TESTING_GUIDE.md)) |
| Deploy | `.github/workflows/deploy.yml`, `scripts/deploy/` | Publica, confere e volta atrás ([`CICD_OIDC.md`](CICD_OIDC.md)) |
| Arquivos grandes | `static/` no bucket | Áudio e PDF mantidos à mão, fora do Git ([`MANUTENCAO.md`](../s3-migration/MANUTENCAO.md)) |

## Currículo

A fonte é `public/cv.json`. O gerador grava o texto em `src/curriculo.html` e na home. Mudar o currículo exige gerar, abrir PR e publicar.
As chaves e o fluxo estão no [`README.md`](../../README.md#-currículo-cvjson); a spec da página, em [`pages/portfolio/`](pages/portfolio/).

## Decisões

| Decisão | Motivo | Custo aceito |
| :-- | :-- | :-- |
| MPA, sem framework de SPA | HTML indexável e páginas independentes | Repetição entre páginas, resolvida por gerador |
| Conteúdo gravado antes do build | Buscador, leitor de tela e agente leem tudo sem JavaScript | Todo ajuste de texto pede deploy |
| Gerador com `--check`, saída no Git | O diff mostra o que vai ao ar | Mais arquivos por PR |
| Tradução local (Argos) | Sem custo de token e reproduzível | Tradução literal em alguns termos ([estudo](../I18N_TERMINOLOGIA_ARGOS.md)) |
| Tailwind v4 por página | Cada página leva só o próprio CSS | Não há folha global |
| S3, CloudFront e OIDC | Sem servidor e sem chave fixa | Sem ambiente de homologação |
| Deploy não espera o gate completo | Publicação em cerca de 2 minutos e retorno rápido (D3) | Falha de interface pode ficar no ar até o PR seguinte |

Decisões com contexto e alternativas ficam em [`decisions/`](../decisions/) e nas pastas das páginas.

---

## Feed RSS

Dois feeds RSS 2.0 (PT-BR e EN) gerados por `scripts/gen-feed.mjs` (SDD-feed.md):

| Arquivo | URL pública | Content-Type |
|:--------|:------------|:-------------|
| `public/feed.xml` | `/feed.xml` | `application/rss+xml; charset=utf-8` |
| `public/en/feed.xml` | `/en/feed.xml` | `application/rss+xml; charset=utf-8` |

**Fontes**: artigos de vídeos publicados (`content/videos/<id>.md`, campo `revisado_em`) e nós do catálogo (`specs/ecosystem.nav.yaml`), ordenados por data descendente, limitados a 50 itens.

**Geração automática**: `gen-videos.mjs`, `gen-catalogo.mjs` e `sync-i18n.mjs` chamam `gen-feed.mjs` após cada escrita. `quality-gate.mjs` verifica com `--check`.

**Deploy**: `deploy.yml` corrige o Content-Type após o sync, aguarda a invalidação do CloudFront e notifica o hub WebSub (`https://pubsubhubbub.appspot.com/`) e o IndexNow (`https://api.indexnow.org/IndexNow`) com os itens novos. Falhas nos avisos viram `::warning::` e não reprovam o deploy.

**IndexNow**: chave em `public/<chave>.txt` (commitada; a chave é pública por design do protocolo).

---

## Mudança na AWS

1. Atualize a spec, em geral [`CICD_OIDC.md`](CICD_OIDC.md).
2. Escreva um `.sh` para o **AWS CloudShell** em `infra/scripts/`, com o `Content-Type` declarado quando enviar arquivo.
3. Deixe a lista de conferência e o modo de voltar atrás.
4. Permissão, política ou versionamento de bucket, DNS e exclusão sem volta são **R3**: só com autorização explícita do Issei.
