# SDD — Feed RSS do site

> **Status:** especificado, não implementado. A implementação começa só quando o Issei pedir.
> **Data:** 2026-12-02 · **Origem:** [PROPOSTA-feed.md](PROPOSTA-feed.md), decisões D1 a D8 do Issei em 2026-12-02.
> **Escopo:** repositório `issei/mauricio-site`.

## 1. Objetivo

O site publica dois feeds RSS 2.0, um em português e um em inglês. Cada feed anuncia os
artigos de vídeo publicados e as páginas autorais do catálogo. Os feeds são gerados a partir
das fontes que já existem. Ninguém escreve item de feed à mão.

**Entra:**

- gerador `scripts/gen-feed.mjs` com `--check` no quality gate;
- `public/feed.xml` (PT) e `public/en/feed.xml` (EN);
- autodescoberta em toda página, injetada no build;
- link visível em `/videos` e `/catalogo`;
- `robots.txt`, `llms.txt`, Content-Type no deploy, aviso por WebSub e IndexNow;
- data em `datePublished` nas duas páginas do catálogo que não a têm.

**Fica fora:** texto completo no feed, podcast (enclosure de áudio), automação de newsletter
ou de redes sociais.

## 2. Decisões que esta especificação aplica

| Id | Decisão do Issei (2026-12-02) | Onde se aplica |
| :--- | :--- | :--- |
| D1 | Entram artigos de vídeo publicados e páginas do catálogo; fichas e trajetória ficam fora. | §4.1 |
| D2 | Data do artigo de vídeo = data em que foi ao ar no site (`revisado_em`). | §4.2 |
| D3 | Data da página = `datePublished` do JSON-LD da própria página. | §4.2 |
| D4 | RSS 2.0, com título, resumo e link. | §3, §4.2 |
| D5 | Link visível em `/videos` e `/catalogo`. | §6.2 |
| D6 | Feed em inglês junto, em `/en/feed.xml`. | §4.3 |
| D7 | O feed declara um hub WebSub e o deploy avisa o hub. | §3, §7.3 |
| D8 | O deploy envia as URLs novas ao IndexNow. | §7.4 |

## 3. Arquivos e URLs

| URL | Arquivo | Content-Type em produção |
| :--- | :--- | :--- |
| `/feed.xml` | `public/feed.xml` (gerado, versionado) | `application/rss+xml; charset=utf-8` |
| `/en/feed.xml` | `public/en/feed.xml` (gerado, versionado) | `application/rss+xml; charset=utf-8` |
| `/<chave>.txt` | `public/<chave>.txt` (chave do IndexNow, 32 caracteres hexadecimais) | `text/plain` |

`public/en/feed.xml` fica em `public/en/`, mas **não** passa pelo Argos. O `gen-feed.mjs` o
escreve a partir dos espelhos já traduzidos. O arquivo entra na lista de exclusão do
`scripts/i18n/assets.py`, para o `sync-i18n` não o tratar como ativo a traduzir.

Canal de cada feed:

```xml
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Maurício Yokoyama Issei</title>
    <link>https://mauricio.issei.com.br/</link>            <!-- /en/ no feed EN -->
    <description>…</description>                           <!-- texto fixo no gerador, PT ou EN -->
    <language>pt-BR</language>                              <!-- en no feed EN -->
    <lastBuildDate>…</lastBuildDate>                        <!-- data do item mais recente -->
    <atom:link rel="self" type="application/rss+xml" href="https://mauricio.issei.com.br/feed.xml"/>
    <atom:link rel="hub" href="https://pubsubhubbub.appspot.com/"/>
    <item>…</item>
  </channel>
</rss>
```

O hub é o hub público do Google. O PR de implementação confere o endereço na documentação do
hub antes de gravar.

## 4. Conteúdo

### 4.1 Seleção dos itens

| Requisito | Regra |
| :--- | :--- |
| RF-FD-01 | Entra todo `content/videos/<id>.md` com `status: publicado`. |
| RF-FD-02 | Entra todo nó listado em `pillars[].nodes` de `specs/ecosystem.nav.yaml`. |
| RF-FD-03 | Não entram: fichas (`ficha`, `rascunho`, `removido`), `entradas`, `trajetoria` e páginas fora do YAML. |
| RF-FD-04 | Não entra página cujo HTML tem `noindex` na meta `robots`. O gerador lê a meta do arquivo em `src/`. |
| RF-FD-05 | Os itens são ordenados pela data, do mais recente ao mais antigo. Empate: ordem alfabética do `link`. |
| RF-FD-06 | Cada feed tem no máximo 50 itens. |

### 4.2 Campos do item

| Requisito | Campo | Artigo de vídeo | Página do catálogo |
| :--- | :--- | :--- | :--- |
| RF-FD-07 | `title` | `youtube.titulo` | `title` do nó |
| RF-FD-08 | `link` | `https://mauricio.issei.com.br/videos/<slug>` | `https://mauricio.issei.com.br/<arquivo sem .html>` |
| RF-FD-09 | `guid isPermaLink="true"` | igual ao `link` | igual ao `link` |
| RF-FD-10 | `pubDate` | `revisado_em` | `datePublished` do JSON-LD da página |
| RF-FD-11 | `description` | `resumo` + frase "Vídeo publicado no YouTube em <data>." | `descricao` do nó |
| RF-FD-12 | `category` | rótulo de cada tema (`content/temas.yml`) | rótulo de cada tema + rótulo da natureza |

- RF-FD-13: a data vira RFC 822 com hora fixa `12:00:00 -0300`. Uma data só com dia não muda
  de dia em nenhum fuso do Brasil.
- RF-FD-14: o gerador reprova (sai ≠0) quando um item selecionado não tem data válida. Uma
  data fora do formato `AAAA-MM-DD` (com ou sem hora) é inválida.
- RF-FD-15: texto vai escapado como XML (`&`, `<`, `>`, `"`, `'`). Sem CDATA.

### 4.3 Feed em inglês

- RF-FD-16: os itens são os mesmos do feed PT (§4.1) que **têm** espelho em `src/en/`.
  Item sem espelho fica fora até o espelho existir.
- RF-FD-17: `title` e `description` vêm do `<title>` e da meta `description` do espelho.
  A leitura reaproveita `tituloEDescricao()` de `scripts/gen-busca.mjs`.
- RF-FD-18: `link` e `guid` usam `/en/`. `pubDate` é a mesma do item PT. O item EN sai
  sem `category`: `content/temas.yml` não tem rótulo em inglês (conferido em 2026-12-02).

## 5. Gerador

- RF-FD-19: `node scripts/gen-feed.mjs` grava os dois feeds. `--check` não grava e sai ≠0 se
  algum arquivo divergir da fonte.
- RF-FD-20: a saída é determinística. A mesma fonte gera o mesmo arquivo, byte a byte. Não
  há hora de execução no arquivo.
- RF-FD-21: a leitura das fontes reaproveita `loadContent()` de `gen-videos.mjs` e
  `loadEcossistema()` de `catalogo/dados.mjs`. Não há segunda cópia dessas regras.
- RF-FD-22: `gen-videos.mjs` e `gen-catalogo.mjs` chamam o gerador do feed no fim. O
  `sync-i18n.mjs` chama o gerador depois de traduzir, como já faz com o `gen-cabecalho.mjs`.
- RF-FD-23: o quality gate roda `node scripts/gen-feed.mjs --check`, na mesma linha dos
  outros geradores (`scripts/quality-gate.mjs`).

## 6. Descoberta e divulgação

### 6.1 Autodescoberta

- RF-FD-24: um plugin do Vite (`transformIndexHtml`) injeta no `<head>` de toda página PT
  `<link rel="alternate" type="application/rss+xml" title="Maurício Yokoyama Issei" href="/feed.xml">`
  e, em toda página de `src/en/`, o mesmo link para `/en/feed.xml`.
- RF-FD-25: o plugin não edita nenhum `src/*.html`. Assim nenhum espelho `/en/` fica velho
  por causa da autodescoberta.

### 6.2 Link visível

- RF-FD-26: `/videos` (template em `gen-videos.mjs`) e `/catalogo` (bloco gerado por
  `gen-catalogo.mjs`) ganham um link de texto "Assinar o feed RSS" para `/feed.xml`. Um ícone,
  se houver, é decorativo (`aria-hidden="true"`). O nome acessível é o texto do link.
- RF-FD-27: o espelho `/en/catalogo` aponta para `/en/feed.xml`. O texto em inglês vem do
  Argos, no `i18n:sync`.

### 6.3 Buscadores e agentes

- RF-FD-28: `public/robots.txt` ganha `Sitemap: https://mauricio.issei.com.br/feed.xml` e
  `Sitemap: https://mauricio.issei.com.br/en/feed.xml`, depois da linha do `sitemap.xml`.
- RF-FD-29: `scripts/gen-llms.mjs` cita `/feed.xml` no `llms.txt` como lista de conteúdos
  recentes.

## 7. Deploy

### 7.1 Ordem dos passos novos em `.github/workflows/deploy.yml`

1. **Antes** do `sync`: baixar os feeds em produção para comparação
   (`curl -fsS https://mauricio.issei.com.br/feed.xml -o "$RUNNER_TEMP/feed-antes.xml" || true`,
   o mesmo para `/en/feed.xml`). Primeira publicação: o arquivo não existe, e todos os itens
   contam como novos.
2. Depois do `sync`: corrigir o Content-Type dos dois feeds (§7.2).
3. Depois da invalidação do CloudFront: esperar a invalidação terminar
   (`aws cloudfront wait invalidation-completed`). Sem essa espera, o hub e o IndexNow podem
   ler a versão antiga em cache.
4. Avisar o hub WebSub (§7.3) e o IndexNow (§7.4).

### 7.2 Content-Type

```bash
for f in feed.xml en/feed.xml; do
  aws s3 cp "dist/$f" "s3://$S3_BUCKET_NAME/$f" \
    --content-type "application/rss+xml; charset=utf-8" --metadata-directive REPLACE
done
```

Pela regra do `AGENTS.md`, o PR traz também `infra/scripts/fix-feed-content-type.sh`, que faz o
mesmo passo no AWS CloudShell, com a lista de conferência no console (§9).

### 7.3 WebSub

- RF-FD-30: `scripts/feed-avisos.mjs --antes <arquivo> --depois <arquivo>` compara os `guid`
  e lista os itens novos. Sem item novo, nenhum aviso é enviado.
- RF-FD-31: para cada feed com item novo, o deploy envia ao hub um POST
  `hub.mode=publish` e `hub.url=<URL do feed>`.

### 7.4 IndexNow

- RF-FD-32: a chave fica em `public/<chave>.txt`. A chave é pública por desenho do protocolo;
  não é segredo.
- RF-FD-33: o deploy envia um POST a `https://api.indexnow.org/IndexNow` com
  `host`, `key`, `keyLocation` e `urlList` = links dos itens novos dos dois feeds.

### 7.5 Falha de aviso

- RF-FD-34: falha no WebSub ou no IndexNow vira `::warning::` no log e **não** reprova o
  deploy. O site já está no ar nesse ponto; o aviso só acelera a descoberta.
- RF-FD-35: o log não imprime a chave do IndexNow além do nome do arquivo público.

## 8. Testes

| Teste | Arquivo | Confere |
| :--- | :--- | :--- |
| Unidade do gerador | `tests/feed.test.mjs` (`node --test`) | seleção (RF-FD-01 a 04), ordem e limite (05, 06), campos (07 a 12), data RFC 822 (13), reprovação sem data (14), escape (15), feed EN só com espelho (16 a 18), determinismo (20). Usa fixtures em diretório temporário, como os testes de `gen-videos`. |
| Unidade dos avisos | `tests/feed-avisos.test.mjs` | itens novos por `guid`; arquivo "antes" ausente; nenhum item novo = nenhum aviso. |
| Gate | `scripts/quality-gate.mjs` | `gen-feed.mjs --check`. |
| Smoke | `tests/feed.spec.js` (Playwright) | `/feed.xml` e `/en/feed.xml` respondem 200 e o XML é bem formado (`DOMParser` sem `parsererror`); a home e uma página `/en/` têm o link de autodescoberta certo; `/videos` e `/catalogo` têm o link visível com nome acessível. |
| Acessibilidade | catraca `tests/a11y/baseline.json` | o link novo não aumenta a dívida. |

## 9. Conferência depois do deploy

1. Validar `/feed.xml` e `/en/feed.xml` no validador de feeds do W3C.
2. Conferir o cabeçalho: `curl -sI https://mauricio.issei.com.br/feed.xml` mostra
   `content-type: application/rss+xml; charset=utf-8`.
3. Assinar `/feed.xml` num leitor de feed e conferir os itens mais recentes.
4. No log do deploy: aviso WebSub com resposta 2xx; IndexNow com 200 ou 202.
5. **Passo manual do Issei:** enviar `/feed.xml` e `/en/feed.xml` no Google Search Console e
   no Bing Webmaster Tools, e conferir a chave do IndexNow no Bing Webmaster Tools.

## 10. Plano de entrega

Um PR, nesta ordem de commits:

1. Teste do gerador (falhando) e `scripts/gen-feed.mjs`.
2. Chamadas a partir de `gen-videos`, `gen-catalogo` e `sync-i18n`; `--check` no gate;
   exclusão de `public/en/feed.xml` em `scripts/i18n/assets.py`.
3. `datePublished` em `operacao-capital-cognitivo` e `boutique-empresarial-showcase`
   (conferir a data real com o histórico do Git das duas páginas).
4. Plugin de autodescoberta, link visível, `robots.txt`, `llms.txt`.
5. Passos de deploy, `scripts/feed-avisos.mjs` e teste, chave do IndexNow,
   `infra/scripts/fix-feed-content-type.sh`; seção nova em `docs/specs/ARCHITECTURE.md`.
6. Espelhos `/en/` (catálogo, `llms.txt`, as duas páginas com data nova): `i18n:sync` no
   notebook do Issei, numa worktree separada. Depois, `gen-cabecalho` e `gen-feed` na nuvem.

O PR só é marcado como pronto para merge depois do commit dos espelhos. Sem eles, o gate de
`main` fica vermelho.

## 11. Riscos

| Risco | Mitigação |
| :--- | :--- |
| Hub ou IndexNow fora do ar | Aviso não reprova o deploy (RF-FD-34). O feed continua no ar e os leitores o leem no próximo ciclo. |
| `datePublished` errado numa página | Item fora de ordem. Teste reprova data inválida; a data certa é conferida no histórico do Git no PR. |
| Mudança de slug | Item repetido no leitor. Slugs são fixos desde a coleta. |
| Espelho EN atrasado | O item só falta no feed EN (RF-FD-16); o feed PT não espera o espelho. |
| Rajada de itens na primeira leitura | Aceitável: o leitor mostra os 50 mais recentes uma vez. Os avisos da primeira publicação levam até 100 URLs num só POST. |
