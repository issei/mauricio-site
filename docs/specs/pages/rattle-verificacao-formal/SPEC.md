---
id: SPEC-ra-001
titulo: Página "Rattle: da especificação formal aos bytes de um executável"
data: 2026-12-19
leitor: quem implementa ou revisa a página
padrao_de_redacao: PT-BR controlado (perfil Técnico)
status: implementado (pedido do Issei em 19/12/2026: "implementa")
---

# Página "Rattle: da especificação formal aos bytes de um executável"

A estrutura segue a página
[`frustracao-diante-da-ia`](../frustracao-diante-da-ia/SPEC.md), que já tem artigo, áudio e vídeo
numa só página.

## 1. Informações básicas

| Item | Valor proposto |
| :-- | :-- |
| Arquivos | `src/rattle-verificacao-formal.html`, `src/rattle-verificacao-formal.css`, `src/js/rattle-verificacao-formal.js`. Prefixo de namespace: `.ra-` (não existe no site hoje). |
| URL | `https://mauricio.issei.com.br/rattle-verificacao-formal` (D-ra-1) |
| Fonte do texto | `content/artigos/rattle-verificacao-formal.md`, cópia do artigo enviado pelo Issei em 19/12/2026 (`artigo-tecnico-rattle.md`, ~5.000 palavras, 7 fontes oficiais, data da consulta 19/12/2026). |
| Áudio | `O_que_o_compilador_Rattle_realmente_prova.m4a`, 5 min 47 s, AAC (codificador "Google"). Vai para o S3 em `static/audio/o-que-o-compilador-rattle-realmente-prova.m4a`, fora do git, como os outros áudios. |
| Vídeo | `SX_bgp6Dpxw`, "Rattle, uma linguagem de programação experimental da Anthropic", 9 min 25 s, publicado em 19/12/2026. Coletado em 19/12/2026; `content/videos/SX_bgp6Dpxw.md` tem `pagina: /rattle-verificacao-formal`, sem ficha própria. |
| Apresentação | `Rattle_e_a_Arquitetura_da_Confiança.pdf`, 15 slides em imagem (sem camada de texto), gerados no Gemini Notebook. Fonte de **ideias visuais**, não de conteúdo (seção 4). |
| Catálogo | Nó `rattle-verificacao-formal` em `specs/ecosystem.nav.yaml` (2.3.0), pilar **p2 "Engenharia de Confiança"**, `kind: "Artigo"`, `natureza: estudo`, temas `especificacao-e-desenvolvimento` e `ferramentas-de-ia`. |
| SEO | Entrada em `scripts/seo/pages.mjs`: `TechArticle`, `citation` com as 7 fontes, `video` e `AudioObject` em `extraGraph`, `hasMd: true`, imagem OG `public/og-rattle-verificacao-formal.png` (cartão padrão do `gen-og.mjs`). |

Os arquivos originais estão na pasta do projeto `artigos/rattle/` (fora do repositório público).

## 2. Metacognição de design de conteúdo

**Quem chega, e por onde?**

1. Quem viu o vídeo e quer entender o que o Rattle prova e o que não prova.
2. Quem recebe o link e decide em segundos se o assunto (verificação formal de código gerado por IA) é para ele.
3. Quem estuda métodos formais e quer as fontes oficiais e a tabela da base confiável.

**Qual é o gancho?** O título do áudio já diz: *o que o compilador Rattle realmente prova*. A
tese do artigo é uma distinção: **verificar uma afirmação** não é **garantir tudo o que participa
dela**. O primeiro quadro mostra essa distinção. Ele não promete "código à prova de falhas", porque
o próprio artigo diz o contrário (seção 5).

**Qual é o risco editorial principal?** A apresentação em PDF vende uma "cadeia de confiança
inquebrável" e diz que o Rattle "elimina completamente a lacuna" entre intenção e execução. O
artigo diz o oposto: há duas fronteiras sem prova (fonte → MIR e modelo → máquina real) e uma base
confiável grande. A página segue o artigo. Toda figura que vem de um slide é redesenhada com os
fatos do artigo (seção 4).

**Como encurtar sem reescrever?** A camada de síntese só mostra estruturas que o artigo já tem,
com as palavras dele. Cada figura tem uma tabela ou lista equivalente no artigo, logo abaixo.

**Onde vão o áudio e o vídeo?** Logo depois do primeiro quadro, como em `frustracao-diante-da-ia`:
três portas para o mesmo conteúdo (vídeo, áudio de 6 min, texto de ~25 min). O vídeo usa fachada:
nada do YouTube carrega antes do clique.

## 3. Estrutura da página

1. **Hero:** selo de natureza ("Revisão documental, não auditoria independente"), H1, subtítulo do
   artigo, aviso de estágio experimental (o bloco "Atenção" do artigo, em âmbar), tempos de leitura,
   escuta e vídeo, e a figura V1 em miniatura.
2. **Formatos** (`#formatos`): vídeo (`#assistir`), áudio (`#ouvir`) e texto.
3. **Síntese** (`#sintese`): seis figuras, na ordem do argumento:
   V1 cadeia de garantias → V2 três diretórios → V3 anatomia de um contrato → V5 operadores e
   obrigações → V7 garantido × assumido → V8 base confiável. As outras figuras ficam dentro do artigo,
   na seção que elas ilustram.
4. **Artigo completo** (`#artigo`): sumário, Resumo, seções 1 a 7, Conclusão, Referências oficiais e
   Nota metodológica. O diagrama Mermaid da seção 2.1 vira a figura V1 em SVG (sem biblioteca Mermaid
   na página). Os blocos de código viram `<pre><code>` com rótulo de linguagem e botão copiar.
5. **Como citar e compartilhar**, **AEO** (TL;DR e FAQ com frases do artigo) e **continuação**, como
   nas outras páginas de artigo.

## 4. Triagem da apresentação (15 slides)

Regra: a página reaproveita a **forma** do slide (composição, metáfora visual, ícones de traço), e
o **conteúdo** vem só do artigo. Afirmação do slide que o artigo não sustenta fica fora.

| # | Slide | Decisão | Motivo |
| :-- | :-- | :-- | :-- |
| 1 | Capa: pilha isométrica Rattle / AnTT / lattice | **Adaptar** para a imagem OG e o fundo do hero | Metáfora de camadas é boa. Trocar "Formal Guarantee Lattice" e "Verified Specification" pelas camadas reais: fonte, MIR, AnTT, backend, modelo x86. |
| 2 | O desafio da era da IA: fluxo de código passando por um filtro | **Adaptar** (V0, no hero ou na seção 1) | A seção 1 do artigo fala disso. Tirar "substituir a confiança cega por garantias" e usar a frase do artigo: "submeter a saída a uma verificação mecanizada, com uma base de confiança relativamente pequena". |
| 3 | A tríade: três colunas | **Adaptar** (V2) | Vira o mapa dos três diretórios `rattle/`, `antt/`, `x86-model/` da tabela da seção 1. Tirar "<100 ms incremental" e "espelhada perfeitamente": não estão no artigo. |
| 4 | Rattle × Rust | **Substituir** (V4) | O artigo não compara Rattle com Rust. Compara o **dialeto Rust** com o **Rattle padrão** (tabela da seção 3.1). "Builds 10x mais rápidos" e "ausência absoluta de UB" ficam fora. |
| 5 | Anatomia de um contrato (`at` com quatro chamadas) | **Reaproveitar** (V3) | É o melhor slide. Corrigir: "garantia absoluta" → "sob as hipóteses do modelo"; "biblioteca fantasma" → "vocabulário de `specs/`"; o item 01 é `#[total]` e inclui a hipótese de escalonamento sem inanição. |
| 6 | Linearidade em três trilhas | **Reaproveitar** (V6) | Bate com a tabela da seção 3.5: linear, `Drop`, `Copy`. Acrescentar o limite do artigo: linearidade não prova ausência de vazamento. |
| 7 | Pipeline em quatro caixas | **Adaptar**, junto com V1 | O slide põe "Validação AnTT" no meio de um fluxo linear. O artigo diz que o diagrama representa relações, não a ordem do build. O pipeline vira uma das leituras da V1. |
| 8 | AnTT: cubo isométrico, "1,4 GB", "230 mil teoremas", "tradução da Mathlib" | **Descartar os números** | Os números não estão no artigo. Correção de 19/12/2026: eles estão no README (Mathlib traduzida, mais de 230 mil teoremas; 1,4 GB de termos de prova de uma prova da Hipótese de Riemann Generalizada, ainda sem revisão por pares). O slide os mistura: "1,4 GB de provas simultâneas" não é o que o README diz. |
| 9 | Caixa de táticas (omega, grind, simp/rw, search) | **Reaproveitar** (V9) | Bate com a tabela da seção 4.3. Usar as 8 táticas do artigo, com os papéis do artigo. Tirar "profundidade 5 por padrão": não está no artigo. |
| 10 | Realidade física: 50 milhões de passos, recursão, chamadas presas | **Descartar** | O artigo não fala de limite de passos nem de "bypass". Só "invariantes de laço e medidas decrescentes" (seção 4.3) aparecem, e já cabem na V9. |
| 11 | Descendo ao metal: três camadas e x86-TSO | **Adaptar** (V10) | Usar só o que o artigo diz: x86-64-v3, Linux 6.18, versão Lean testada e versão AnTT assumida, correspondência testada e não provada. |
| 12 | Demonstrações: zlib 1,5x, ray tracer, compilador 100% verificado | **Descartar** | Fora do artigo. Correção de 19/12/2026: o README cita uma zlib verificada "cerca de 1,5x" mais rápida que a libdeflate num benchmark preliminar, e um ray tracer competitivo, também preliminar. O "compilador 100% verificado, auto-hospedado, com paridade LLVM O3" não está no README: o compilador verificado das demos é de uma pequena linguagem de expressões. |
| 13 | Matriz de ameaças: zona garantida × zona assumida | **Reaproveitar** (V7) | Bate com as seções 5.1 a 5.3. Corrigir "absoluta ausência" → "ausência de UB da MIR, sob as hipóteses"; "cumprimento exato e inquebrável" → "conformidade com o contrato de `main`". |
| 14 | "Cadeia de confiança inquebrável" com cadeados iguais | **Inverter** (V1) | A ideia de cadeia fica, mas com **elos de tipos diferentes**: provado (traço cheio), verificado pelo AnTT, confiado (traço tracejado) e testado (pontilhado). É a figura central da página. O "Insight central" do slide contradiz o artigo e fica fora. |
| 15 | Selo "Anthropic Research Labs / Verified Foundation" e "visão inevitável" | **Descartar** | O selo imita uma marca e um certificado que não existem. A "visão inevitável" é previsão, não fato. A página fecha com a Conclusão e as questões em aberto (V11). |

## 5. Catálogo de figuras

Mudança na implementação: o texto das figuras é **HTML**, e o SVG fica só nos ícones e conectores, com `aria-hidden="true"`. Motivo: o tradutor do espelho `/en/` (`scripts/i18n/html_tx.py`) não traduz texto dentro de `<svg>`. Com texto em SVG, o espelho em inglês sairia com as figuras em português, e o leitor de tela leria menos.

Todas as figuras:

- são HTML e CSS, com ícones SVG inline decorativos, sem imagem rasterizada e sem biblioteca;
- usam só os tokens de cor do `:root` de `src/rattle-verificacao-formal.css` (Dark Tech: fundo
  `#0d1117`, acentos `#007bff` e `#8a2be2`, um âmbar para "assumido" e um verde para "provado");
- são `<figure>` com `<figcaption>`; o texto da figura é lido pelo leitor de tela como texto comum;
- não dependem só da cor: o tipo de garantia também aparece no traço (cheio, tracejado, pontilhado)
  e num rótulo de texto;
- cabem em 360 px sem rolagem horizontal (versão vertical no celular quando preciso);
- só animam fora de `prefers-reduced-motion: reduce`, e a animação é só de entrada.

| Id | Figura | Origem visual | Conteúdo (seção do artigo) | Onde fica |
| :-- | :-- | :-- | :-- | :-- |
| V0 | Filtro de verificação | slide 2 | Motivação: o LLM produz, a verificação mecanizada confere (1) | Seção 1 |
| V1 | **Cadeia de garantias com elos diferentes** | slides 7 e 14 + Mermaid da Figura 1 | Fonte → frontend (confiado) → MIR → obrigações → AnTT → veredito; MIR → backend (teorema) → executável; modelo x86 ⇢ máquina real (testado). Legenda dos quatro tipos de elo (2.1 a 2.3) | Hero (miniatura), síntese e seção 2.1 |
| V2 | Três diretórios | slide 3 | `rattle/`, `antt/`, `x86-model/` e a responsabilidade de cada um (1) | Síntese e seção 1 |
| V3 | Anatomia de um contrato | slide 5 | `at` com chamadas para `#[total]`, `requires`, `ensures`, `unsafe` e `specs` (3.3) | Síntese e seção 3.3 |
| V4 | Dois dialetos | slide 4 (substituído) | Dialeto Rust × Rattle padrão, cinco linhas (3.1) | Seção 3.1 |
| V5 | Operadores → obrigações | novo | Sete operações e a propriedade a provar de cada uma (3.4) | Síntese e seção 3.4 |
| V6 | Três trilhas de linearidade | slide 6 | Linear, `Drop`, `Copy` (3.5) | Seção 3.5 |
| V7 | Garantido × assumido | slide 13 | Três garantias (5.1) contra seis limites (5.2) | Síntese e seção 5.1 |
| V8 | Base confiável em camadas | novo | Os sete componentes da TCB (5.3), com o que se assume de cada um | Síntese e seção 5.3 |
| V9 | Caixa de táticas | slide 9 | As 8 táticas e o papel de cada uma (4.3) | Seção 4.3 |
| V10 | Do modelo ao metal | slide 11 | x86-64-v3, Linux 6.18, Lean testado e AnTT assumido (5.3) | Seção 5.3 |
| V11 | Mapa das questões em aberto | slide 15 (substituído) | As dez questões da seção 7, como lacunas | Seção 7 |

A V1 é a figura mais importante. Ela resume o artigo inteiro: **cada elo tem uma natureza
diferente de garantia**.

Implementadas: V1, V2, V3, V5, V6, V7 e V8 na síntese; a Figura 1 (o fluxo do Mermaid) na seção 2.1 e a V10 na seção 5.3. Ficaram fora V0, V4, V9 e V11: repetiriam a tabela do artigo que fica logo ao lado.

## 6. Requisitos

- RF-ra-01: o texto do artigo na página é o da fonte, palavra por palavra (teste compara as palavras), exceto o diagrama Mermaid, que vira a V1.
- RF-ra-02: as 7 referências numeradas batem nos dois sentidos: todo `[n]` do texto aponta para uma referência que existe, e toda referência é citada.
- RF-ra-03: o vídeo só carrega `youtube-nocookie.com` depois do clique; sem JavaScript vale o link "Abrir no YouTube".
- RF-ra-04: o áudio tem controles nativos, link de download e o aviso de que foi gerado por IA no NotebookLM, com a regra "se o áudio e o texto divergirem, o texto prevalece".
- RF-ra-05: toda figura tem `<figcaption>` e texto em HTML; todo SVG da página é decorativo (`aria-hidden="true"`).
- RF-ra-06: nenhuma afirmação descartada na seção 4 aparece na página (teste procura "inquebrável", "elimina completamente", "1,4 GB", "230", "1,5x", "100% verificado").
- RF-ra-07: blocos de código com `lang` correto, rolagem horizontal própria e botão copiar (oculto sem JavaScript).
- RF-ra-08: atalho fixo "↑ Sumário" durante a leitura, como em RF-fr-07.
- RF-ra-09: tema Dark Tech, sem literal de cor fora do `:root` do CSS da página, sem rolagem horizontal em 360 px, animações só sem `prefers-reduced-motion: reduce`.

## 7. Teste

`tests/rattle-verificacao-formal.spec.js`: carrega; um H1; canonical, descrição e OG; seções do
artigo; texto igual ao da fonte; referências nos dois sentidos; 9 figuras com legenda e SVG decorativo;
termos proibidos ausentes (RF-ra-06); áudio; fachada do vídeo; 360 px sem rolagem horizontal;
varredura axe. Mais o `npm run gate` (catraca de acessibilidade e espelhos `/en/`).

## 8. Plano de execução

Cada etapa é um commit; tudo vai num PR só, como nas páginas de artigo anteriores.

1. **Conferir as fontes.** Abrir as 7 URLs do artigo (branch `main` de `anthropics/rattle`) e conferir
   as afirmações das tabelas: comandos do AnTT, táticas, `#[total]`, x86-64-v3, Linux 6.18, falhas
   do cache. Registrar o resultado na seção 10. Erro encontrado vira proposta de correção para o
   Issei; nada muda no texto sem o aval dele.
2. **Coletar o vídeo.** Disparar o `videos-coleta` para trazer `SX_bgp6Dpxw`; no
   `content/videos/SX_bgp6Dpxw.md`, pôr `pagina: /rattle-verificacao-formal` (sem ficha própria,
   como em `pxW2t3E1Wx4`).
3. **Teste primeiro.** Escrever `tests/rattle-verificacao-formal.spec.js` com os requisitos da seção 6.
4. **Página e texto.** `content/artigos/rattle-verificacao-formal.md`, HTML, CSS, JS. Hero, formatos,
   artigo completo, citar e compartilhar.
5. **Figuras.** V1, V3, V7 e V8 primeiro; depois as outras. Revisão com o agente `a11y-design-reviewer`.
6. **Catálogo e SEO.** Nó no `ecosystem.nav.yaml` (2.3.0), `pages.mjs`, imagem OG (adaptação do slide 1
   em SVG, rasterizada pelo script de OG que o site já usa), geradores (`gen-cabecalho`, `gen-busca`,
   `gen-videos`, `gen-llms`) e `--check`.
7. **Áudio.** `upload-audio.sh` nesta pasta, no modelo do `frustracao-diante-da-ia`. O envio para o S3
   roda no notebook do Issei (precisa de `aws sso login`). O arquivo já está lá, em
   `C:\Users\issei\Downloads\O_que_o_compilador_Rattle_realmente_prova.m4a`.
8. **Espelho `/en/`.** Commit com `[i18n-sync]` para o workflow do Argos no GitHub Actions; depois
   `git pull` e só então abrir o PR.
9. **PR.** O merge do PR é a revisão do Issei.

## 9. Decisões para o Issei

Cada decisão tem um padrão. Sem resposta, a implementação segue o padrão.

| Id | Pergunta | Padrão proposto |
| :-- | :-- | :-- |
| D-ra-1 | URL da página | `/rattle-verificacao-formal` (padrão aplicado) |
| D-ra-2 | O texto do artigo entra como está? | Sim, palavra por palavra (padrão aplicado). A conferência das fontes não achou erro. |
| D-ra-3 | As afirmações dos slides que o artigo não sustenta ficam fora (seção 4)? | **Decidido pelo Issei em 19/12/2026:** sim. A página usa a forma dos slides e o conteúdo do artigo. |
| D-ra-4 | Autoria e natureza | Autor Maurício Issei; natureza "Revisão documental, não auditoria independente", como diz a nota metodológica (padrão aplicado). |
| D-ra-5 | Origem do áudio | **Confirmado pelo Issei em 19/12/2026:** gerado no NotebookLM. A página avisa isso. |
| D-ra-6 | O vídeo ganha ficha própria em `/videos/`? | Não: `pagina:` aponta para esta página, como no vídeo `pxW2t3E1Wx4` (padrão aplicado). |

## 10. Riscos e limites conhecidos

- **Conferência das fontes (19/12/2026).** As 7 URLs abrem (HTTP 200) na branch `main` de
  `anthropics/rattle`. Conferidos nelas: o exemplo `at` (idêntico ao README), o exemplo `max` (o guia
  usa `x` e `y`; o artigo avisa que renomeou para `a` e `b`), `IsBuiltFrom`, x86-64-v3, Linux 6.18,
  versão Lean testada e AnTT assumida, axiomas `lem` e `ac` com consistência esperada e não provada,
  falhas do cache do AnTT, `grind_qf`, `default_tactic`, `prove!`/`known.prove`, `MaybeNan`,
  `wrapping_add`, `proved = False`, SHA-256, musl e as obras de `RELATED_WORK.md` e `sources.md`
  citadas no artigo. Nenhum erro encontrado; o texto não mudou. Os exemplos não foram compilados.
- **Áudio sem transcrição.** Ninguém na sessão de planejamento ouviu o áudio. A página não cita o
  conteúdo dele; só o apresenta como versão em áudio do artigo, com o aviso de RF-ra-04.
- **Termos técnicos no espelho `/en/`.** O Argos pode traduzir nomes como `requires`, `ensures`,
  `Drop` e `Copy`. Os nomes ficam em `<code>`, que o pipeline de tradução preserva; conferir no
  espelho antes do PR.
- **Tamanho.** Doze figuras e ~5.000 palavras. As figuras ficam no HTML (sem pedido de rede), mas
  cada uma precisa de no máximo ~4 KB de SVG para a página não pesar.

## 11. Revisão de 19/12/2026 (pedido do Issei)

Ajustes pedidos, sem reconstruir a página. Fontes conferidas no commit
`3237c1496bb7566637d2bacf51c67d8c984d4e56` de `anthropics/rattle` (único commit, "Initial release",
17/12/2026; igual à `main` em 19/12/2026; o commit não tem assinatura GPG).

| Ajuste | O que mudou | Fonte |
| :-- | :-- | :-- |
| AnTT × tradução confiada | Tabela da seção 2.3 e figura V1: a leitura do contrato pelo frontend é confiada; o AnTT verifica só as provas. V1 passa de 4 para 5 elos. | THREAT_MODEL.md, "What is trusted" (front end; borrow checker e gerador de provas não confiados) |
| Terminação | Parágrafo novo depois da lista da seção 5.1; notas em V3 e V7. Terminar inclui abortar. | THREAT_MODEL.md, "What a verified build guarantees"; THREAT_MODEL_DETAILS.md (abortos por recurso) |
| Axiomas falsos | Seções 4.4 e 5.5 e nota de V8: um axioma falso anula todas as garantias do veredito; os axiomas ficam em `NOME.verdict.axioms`. | THREAT_MODEL.md, "With foreign code" |
| Sumário | `<ul>` sem marcador; os títulos já têm número. | — |
| Redundâncias | Os textos das figuras da síntese repetiam frases das tabelas do artigo; viraram rótulos curtos. O artigo mantém o texto completo. | — |
| Referências | Links do GitHub fixados no commit acima (artigo, página, JSON-LD). | — |
| VideoObject | Nó `#video` no JSON-LD, com os metadados da coleta do YouTube (`content/videos/SX_bgp6Dpxw.md`). Esta página substitui a ficha do vídeo, então é a página de exibição dele. | — |
| Áudio | O arquivo não estava no S3 (404 `NoSuchKey`). Enviado em 19/12/2026 com `audio/mp4`; URL pública responde 206 e o SHA-256 confere. | — |

O texto do artigo mudou nos pontos acima, a pedido do autor; `content/artigos/rattle-verificacao-formal.md` acompanha a página.
