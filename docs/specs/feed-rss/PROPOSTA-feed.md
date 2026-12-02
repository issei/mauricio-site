# Proposta — feed RSS do site

> **Status:** decisões D1 a D6 tomadas pelo Issei em 2026-12-02; D7 e D8 (seção 6.6) esperam o Issei. Nenhum código foi escrito; a implementação espera a aprovação do Issei.
> **Data:** 2026-12-02 · **Pedido de:** Issei · **Escopo:** repositório `issei/mauricio-site`.

## 1. Problema

O Issei quer um feed RSS com os artigos, os artigos de vídeo e os outros conteúdos do site.
O feed precisa receber cada conteúdo novo sem trabalho manual extra.

Hoje o site não tem feed. Quem quer acompanhar o site precisa voltar à home, ao catálogo ou
ao canal do YouTube. O canal já tem feed próprio, mas esse feed lista os vídeos, não os
artigos que o site escreve sobre eles.

## 2. Princípio: o feed é mais uma saída dos dados que já existem

O site já gera páginas a partir de dados. O feed segue o mesmo desenho: **dado entra,
arquivo sai**, e o quality gate confere se o arquivo está em dia.

| Conteúdo | Fonte única que já existe | Gerador atual |
| :--- | :--- | :--- |
| Artigos de vídeo | `content/videos/<id>.md` com `status: publicado` (73 hoje) | `scripts/gen-videos.mjs` |
| Páginas autorais (artigos, ensaios, cases, propostas) | nós dos pilares de `specs/ecosystem.nav.yaml` (31 hoje) | `scripts/gen-catalogo.mjs` |
| Índice de busca (junta os dois acima) | as duas fontes acima | `scripts/gen-busca.mjs` |

O `gen-busca.mjs` já lê as duas fontes e monta uma lista única de itens com título, URL,
resumo e temas. O gerador do feed reaproveita essa leitura. Ninguém escreve item de feed
à mão.

## 3. O que já está resolvido pela infraestrutura atual

Conferido no repositório em 2026-12-02:

- **Roteamento.** A CloudFront Function (`infra/cloudfront-functions/viewer-request.js`)
  só reescreve caminhos sem extensão. `/feed.xml` passa intacto até o S3.
- **Cache.** Todo deploy invalida `/*`. O feed novo fica visível logo após o merge.
- **Content-Type.** O `aws s3 sync` deduz o tipo pela extensão. Para `.xml`, o tipo é
  `application/xml`, que os leitores de feed aceitam. O tipo exato
  (`application/rss+xml`) exige um passo de correção no deploy, como já existe para
  `.well-known/*`, `.avif` e `.webp` (seção 6).
- **Deploy.** O merge em `main` publica. O feed não precisa de nenhum serviço novo.

## 4. Formato

| Opção | Vantagem | Desvantagem |
| :--- | :--- | :--- |
| **A. RSS 2.0** (`/feed.xml`) | É o formato que as pessoas chamam de "RSS". Todo leitor aceita. É também o formato de podcast, previsto para os áudios na fase 3 dos vídeos. | Especificação mais solta (datas em RFC 822, sem identificador obrigatório). |
| B. Atom 1.0 (`/feed.atom`) | Especificação mais rigorosa (identificador e data de atualização obrigatórios). | Nome menos conhecido. Podcast continua exigindo RSS 2.0. |
| C. Os dois | Atende qualquer leitor. | Dois arquivos para manter e testar, sem ganho real: todo leitor atual lê os dois formatos. |

**Recomendação:** A. Um arquivo `public/feed.xml` em RSS 2.0, com `atom:link rel="self"`
(boa prática que os validadores pedem) e `guid` estável por item.

## 5. Conteúdo do feed

### 5.1 O que entra

| Entra | Não entra | Motivo |
| :--- | :--- | :--- |
| Artigo de vídeo com `status: publicado` | Ficha de vídeo sem artigo (`ficha`, `rascunho`) | A ficha é `noindex`: não é conteúdo novo do site, e o feed do YouTube já anuncia o vídeo. |
| Nó de `ecosystem.nav.yaml` nos pilares | `entradas` (home, carreira, catálogo, vídeos) e páginas legais | Entrada e página legal não são conteúdo publicado numa data. |
| — | Nó da `trajetoria` (life, life3d, terminal-evolutivo) | Narrativa pessoal sem data de publicação (D1). |
| — | Páginas fora do YAML (propostas `noindex`, utilitários, lifeos) | Fora do catálogo público por decisão anterior. |

### 5.2 Campos de cada item

| Campo RSS | Artigo de vídeo | Página autoral |
| :--- | :--- | :--- |
| `title` | `youtube.titulo` | `title` do nó |
| `link` | `https://mauricio.issei.com.br/videos/<slug>` | `https://mauricio.issei.com.br/<arquivo sem .html>` |
| `guid` (`isPermaLink="true"`) | igual ao `link` | igual ao `link` |
| `pubDate` | data em que o artigo foi ao ar (D2) | data de publicação da página (D3) |
| `description` | `resumo` | `descricao` do nó |
| `category` | rótulos dos `temas` | rótulos dos `temas` + natureza |

O `guid` é a URL. Se um slug mudar, o leitor mostra o item de novo. Os slugs já são fixos
desde a primeira coleta, então esse risco é baixo.

### 5.3 Texto completo ou resumo

| Opção | Vantagem | Desvantagem |
| :--- | :--- | :--- |
| **A. Resumo e link** | Igual para os dois tipos de conteúdo. A pessoa lê no site, com cabeçalho, acessibilidade e áudio. | Quem lê só no leitor de feed precisa abrir o site. |
| B. Texto completo do artigo de vídeo em `content:encoded`; resumo nas páginas autorais | O artigo de vídeo já é Markdown simples e o `gen-videos.mjs` já o converte em HTML. | Dois comportamentos no mesmo feed. As páginas autorais têm HTML interativo e não cabem num leitor de feed. |

**Recomendação:** A. A opção B pode entrar depois sem mudar o endereço do feed.

### 5.4 Quantidade de itens

O feed traz os **50 itens mais recentes**. Leitores de feed leem o arquivo inteiro a cada
consulta, e 50 itens cobrem vários meses de publicação. O arquivo completo continua no
catálogo e em `/videos`.

## 6. Como o feed se mantém atualizado

### 6.1 Onde gerar

| Opção | Como funciona | Avaliação |
| :--- | :--- | :--- |
| **A. Gerador versionado** | `scripts/gen-feed.mjs` grava `public/feed.xml`. O arquivo entra no commit. `--check` no quality gate. | Mesmo padrão de `gen-busca`, `gen-llms` e `gen-videos`. O diff do PR mostra o que o feed vai anunciar. |
| B. Plugin do Vite no build | O feed só existe em `dist/`. | Ninguém vê o feed antes do deploy. Foge do padrão do repositório. |
| C. Workflow do GitHub Actions agendado | Um job regenera o feed e abre PR. | Mais uma peça para manter. O conteúdo só muda por PR, então um agendamento não traz nada. |

**Recomendação:** A.

### 6.2 Regras do gerador

1. O arquivo é **determinístico**: mesma fonte, mesmo arquivo. O `lastBuildDate` é a data
   do item mais recente, não a hora da execução. Sem isso, o `--check` falharia em todo PR.
2. O `gen-videos.mjs` e o `gen-catalogo.mjs` chamam o gerador do feed no fim, como já
   acontece com outros geradores. Quem publica um artigo de vídeo ou acrescenta um nó ao
   YAML já atualiza o feed sem passo extra.
3. O quality gate roda `node scripts/gen-feed.mjs --check`. Se alguém esquecer, o gate
   reprova o PR.
4. O XML é validado no teste: estrutura RSS 2.0, datas válidas, `guid` único, nenhuma URL
   para página `noindex`.

### 6.3 Fluxo de publicação depois da mudança

O fluxo dos artigos de vídeo e das páginas não muda:

1. O PR edita a fonte (`content/videos/<id>.md` ou `ecosystem.nav.yaml`).
2. O gerador da fonte roda e atualiza também `public/feed.xml`.
3. O gate confere. O merge publica. O leitor de feed recebe o item na próxima consulta.

### 6.4 Descoberta do feed

- **Autodescoberta.** Toda página ganha
  `<link rel="alternate" type="application/rss+xml" title="…" href="/feed.xml">` no `<head>`.
  A injeção acontece no build, por um plugin do Vite, igual ao plugin `hreflang-pt`.
  Assim nenhum `src/*.html` muda, e os espelhos `/en/` não ficam velhos (editar a fonte
  PT exigiria rodar o `i18n:sync` no notebook do Issei para todas as páginas).
- **Link visível.** Em `/videos` e `/catalogo` (D5). O link no catálogo entra pelo `gen-catalogo.mjs`.
- **Google Search Console.** O Search Console aceita feed RSS como sitemap. Enviar
  `/feed.xml` lá ajuda o Google a ver páginas novas mais cedo. É um passo manual, de uma vez.

### 6.5 Deploy e AWS

Um passo novo no `deploy.yml`, depois do `sync`, corrige o tipo:

```bash
aws s3 cp dist/feed.xml "s3://$S3_BUCKET_NAME/feed.xml" \
  --content-type "application/rss+xml; charset=utf-8" --metadata-directive REPLACE
```

Pela regra do `AGENTS.md`, o PR de implementação traz também um script `.sh` que roda no
AWS CloudShell e faz o mesmo passo à mão, com uma lista de conferência no console.

### 6.6 Indexação e divulgação (pesquisa de 2026-12-02)

Fontes lidas em 2026-12-02:
[Google, "Criar e enviar um sitemap"](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap?hl=pt-br) (atualizada em 2026-07-15),
[Google Discover](https://developers.google.com/search/docs/appearance/google-discover) (atualizada em 2026-03-09),
[IndexNow no Bing](https://www.bing.com/indexnow/getstarted) e
[W3C WebSub](https://www.w3.org/TR/websub/) (Recomendação de 2026-06-02).

| Achado | Fonte | Efeito na proposta |
| :--- | :--- | :--- |
| O Google aceita RSS 2.0 e Atom 1.0 como sitemap e diz que não tem preferência entre os formatos. O feed só informa URLs recentes. | Google, sitemap | O feed **completa** o `sitemap.xml`, não o substitui. Acrescentar `Sitemap: https://mauricio.issei.com.br/feed.xml` (e o `/en/`) ao `public/robots.txt` e enviar os dois no Search Console. |
| Para RSS e Atom, o Google indica o WebSub para avisar os buscadores de mudanças. O endpoint de ping de sitemap do Google foi desativado em 2023. | Google, sitemap; WebSub | O aviso ativo ao Google passa pelo WebSub: o feed declara um hub (`atom:link rel="hub"` e `rel="self"`) e o deploy avisa o hub depois do `sync` (D7). |
| O IndexNow recebe a lista de URLs novas ou alteradas por um POST, com uma chave publicada na raiz do site. A página do Bing não cita feed nem diz se o Google participa. | Bing, IndexNow | Passo opcional no deploy: enviar ao IndexNow as URLs dos itens novos do feed (D8). Alcança Bing e os outros buscadores que usam o protocolo. |
| O Discover não exige feed nem marcação especial. Pede título claro e imagem grande (pelo menos 1200 px, `og:image`, `max-image-preview:large`). | Google Discover | O feed não muda nada no Discover. A imagem de compartilhamento das páginas é o que conta. |
| Submeter sitemap ou URL é "apenas uma dica" e não garante rastreamento nem indexação. | Google, sitemap; Bing | Nenhum desses passos promete posição na busca. Eles reduzem o tempo até o buscador ver a página nova. |

**AEO (motores de resposta).** Não achei documentação oficial de motor de resposta (ChatGPT,
Perplexity, Gemini, Copilot) que diga ler feed RSS. O que existe são artigos de blog, sem
fonte primária. O site já atende agentes com `llms.txt`, `llms-full.txt` e o gêmeo `.md` de
cada página. A recomendação é só citar `/feed.xml` no `llms.txt` (gerado por
`scripts/gen-llms.mjs`) como lista de conteúdos recentes, sem esperar ganho medido.

**Divulgação.** O feed permite automatizar a distribuição em ferramentas que leem RSS:
leitores de feed, newsletter a partir de RSS e publicação em redes sociais. Isso fica fora
desta proposta; cada ferramenta é uma decisão separada do Issei.

## 7. Inglês

Os espelhos `/en/` são gerados pelo Argos no notebook do Issei, depois do PR em português.
Um feed em inglês teria duas fontes de atraso: o espelho e o próprio feed.

| Opção | Avaliação |
| :--- | :--- |
| **A. Só `/feed.xml` em português agora** | Simples. Cobre o público atual do site. |
| B. `/en/feed.xml` junto | O `gen-busca.mjs` já monta um índice em inglês a partir dos espelhos e pode servir de base. Mas um item só entra quando o espelho existe, então o feed em inglês anuncia com atraso. |

**Recomendação:** A agora, B numa segunda etapa se houver leitores em inglês.

**Decisão (D6, Issei, 2026-12-02):** B. O `gen-feed.mjs` grava também `public/en/feed.xml`, com título e resumo lidos dos espelhos `/en/` (como o `gen-busca.mjs` faz). Item sem espelho fica fora do feed em inglês até o espelho existir. O espelho do feed **não** passa pelo Argos: é gerado a partir dos espelhos já traduzidos, então o `sync-i18n` precisa chamar o gerador do feed depois de traduzir (como já faz com o `gen-cabecalho`). A autodescoberta nas páginas `/en/` aponta para `/en/feed.xml`.

## 8. Decisões para o Issei

Uma pergunta de cada vez. A recomendação está marcada.

| Id | Pergunta | Recomendação |
| :--- | :--- | :--- |
| D1 | O feed traz artigos de vídeo **e** páginas autorais do catálogo, ou só um dos dois? As narrativas da trajetória entram? | **Decidida (Issei, 2026-12-02):** artigos de vídeo publicados e páginas do catálogo; fichas de vídeo e trajetória fora. |
| D2 | A data do artigo de vídeo no feed é a data em que o artigo foi ao ar no site (`revisado_em`) ou a data do vídeo no YouTube (`youtube.publicado_em`)? | **Decidida (Issei, 2026-12-02):** data em que o artigo foi ao ar no site (`revisado_em`). A data do vídeo aparece no texto do item. |
| D3 | A data da página autoral vem de um campo novo `publicado_em` no `ecosystem.nav.yaml` ou do `datePublished` que já está no JSON-LD de cada página? | **Decidida (Issei, 2026-12-02):** ler o `datePublished` do JSON-LD de cada página. Conferido em 2026-12-02: 29 dos 31 nós dos pilares têm a data; faltam `operacao-capital-cognitivo` e `boutique-empresarial-showcase`. O teste do gerador reprova nó sem data válida. |
| D4 | Formato e conteúdo: RSS 2.0 com resumo e link? | **Decidida (Issei, 2026-12-02):** RSS 2.0 em `/feed.xml`, com título, resumo e link (seções 4 e 5.3). |
| D5 | Onde aparece o link visível para o feed: cabeçalho comum, catálogo, `/videos`, ou nenhum? | **Decidida (Issei, 2026-12-02):** `/videos` e `/catalogo`. O catálogo tem espelho `/en/`, então o PR de implementação inclui o `i18n:sync` no notebook do Issei. |
| D6 | Feed em inglês agora ou depois? | **Decidida (Issei, 2026-12-02):** junto. Sai também `/en/feed.xml` (seção 7, opção B). |
| D7 | O feed declara um hub WebSub e o deploy avisa o hub a cada publicação? | Sim. É o caminho que o Google indica para feeds, e custa um passo no deploy. |
| D8 | O deploy envia as URLs novas ao IndexNow (Bing e outros)? | Sim, depois do D7. Exige publicar uma chave em `public/` e um passo no deploy. |

## 9. Plano depois das decisões

1. SDD curto em `docs/specs/feed-rss/SDD-feed.md`, com as decisões registradas.
2. PR de implementação: `scripts/gen-feed.mjs` (PT e EN) + teste, chamada a partir de `gen-videos`
   e `gen-catalogo`, `--check` no gate, plugin de autodescoberta, passo de Content-Type no
   deploy e script do CloudShell.
3. Conferência depois do deploy: validar `/feed.xml` no validador do W3C, assinar num
   leitor de feed e conferir o Content-Type na resposta.
4. Passo manual do Issei: enviar `/feed.xml` no Google Search Console.

## 10. Riscos

| Risco | Efeito | Mitigação |
| :--- | :--- | :--- |
| Muitos artigos publicados no mesmo dia (46 em 2026-11-19) | O leitor recebe uma rajada de itens. | Aceitável: aconteceu uma vez, no lote de estreia. Quem assina recebe os 50 itens mais recentes na primeira leitura e, depois, só os novos. |
| Data da página errada ou ausente | Item fora de ordem. | Teste exige `datePublished` válido no JSON-LD de todo nó que entra no feed. O PR de implementação acrescenta a data nas duas páginas que não a têm. |
| Mudança de slug | Item repetido no leitor. | Slugs já são fixos; o teste pode avisar quando um `guid` some do feed. |
| Página `noindex` anunciada | Conteúdo não revisado exposto. | Teste reprova `link` para página `noindex` ou rascunho. |
