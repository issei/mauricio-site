# Página /riscos-de-produto

```yaml
id: SPEC-rp-001
data: 2026-12-30
leitor: quem implementa ou revisa a página
status: aceita, 30/12/2026, "crie e elabore uma nova página de artigo para o novo vídeo publicado" (pilar, natureza e temas são proposta; ver seção 7)
pagina:
  prefixo: "rp"
  titulo: "Riscos de produto de Marty Cagan e Product Discovery"
  h1: "Antes de construir, descubra: os riscos de produto de Marty Cagan e o papel do Product Discovery"
  descricao: "Os quatro riscos de produto de Marty Cagan, o quinto risco ético e como o Product Discovery transforma incerteza em evidência antes de construir."
  rotulo: "Riscos de produto"
  menu: "Riscos de produto e Product Discovery"
  cartao: "Valor, usabilidade, viabilidade técnica, viabilidade de negócio e ética: que evidência conta para cada risco, com vídeo, recibo de risco e checklist."
  assunto: "Gestão de produto"
  formato: "Artigo"
  pilar: "p1"
  natureza: "estudo"
  temas: [gestao-e-estrategia, dados-e-decisao]
  publicado_em: "2026-12-31"
  schema: Article
```

## 1. Informações básicas

| Item | Valor |
| :-- | :-- |
| URL | `https://mauricio.issei.com.br/riscos-de-produto` |
| Fonte do texto | `content/artigos/riscos-de-produto.md`. Rascunho do Issei enviado em 30/12/2026 (`artigo-riscos.md`, cópia na pasta do projeto `artigos/riscos-de-produto/`), limpo e conferido com as fontes (seção 6). |
| Vídeo | `QLYcXsNomYM`, "Os 4 Riscos de Produto de Marty Cagan (e como validá-los no Product Discovery)", 9 min 31 s, publicado em 31/12/2026, coletado no mesmo dia. `content/videos/QLYcXsNomYM.md` ganha `pagina: /riscos-de-produto`, sem ficha própria. |
| Mapa mental | Imagem do NotebookLM enviada pelo Issei. Serve para conferir a cobertura dos temas, não entra na página. Todos os ramos estão no artigo. |
| Áudio | Não há. |
| Listada? | Sim. Nó `riscos-de-produto` no YAML. |

## 2. Para quem e para quê

1. Quem viu o vídeo e quer o texto completo com as fontes.
2. Quem trabalha em time de produto e quer saber que evidência conta para cada risco.
3. Quem chega pelo link e decide em segundos se o assunto interessa.

Depois de ler, a pessoa consegue: nomear os cinco riscos e quem lidera cada um, separar evidência fraca de evidência forte, preencher um recibo de risco para uma ideia e conferir um checklist antes de assumir um compromisso de desenvolvimento.

**Maior risco editorial:** o rascunho veio de uma exportação com favicons, rótulos "Fonte+1", parâmetros `utm_source=chatgpt.com` e textos de componentes interativos. A página usa o texto limpo. Toda afirmação atribuída a uma fonte foi conferida na fonte (seção 6). As correções estão listadas ali.

## 3. Estrutura

1. **Hero:** natureza, H1, subtítulo do artigo, tempos de leitura e de vídeo, botões "Ler o artigo" e "Assistir ao vídeo". No celular, o primeiro quadro mostra o H1 e os botões.
2. **Formatos** (`#formatos`): vídeo em fachada (`#assistir`) e texto completo.
3. **Síntese** (`#sintese`): figura "Os cinco riscos" (pergunta e quem lidera), com as palavras da tabela da seção 3.
4. **Artigo completo** (`#artigo`): sumário e seções 1 a 11, com a nota editorial.
   - Na seção 5.2, o **recibo de risco** interativo: para cada risco, a afirmação, um campo de evidência e a classificação (as quatro da Specky). Contadores e botão "Copiar o registro".
   - Na seção 9, o **checklist** interativo: 18 caixas de marcar, contador, porcentagem, "Reiniciar" e "Copiar o checklist".
5. **Como citar e compartilhar**, **AEO** e **continuação**, como nas outras páginas de artigo.

## 4. Visual

Dark Tech. Prefixo `.rp-`. Cores só no `:root` de `src/riscos-de-produto.css`. Uma cor de apoio por risco na figura da síntese, sempre com o nome do risco em texto. Figuras em HTML, sem texto dentro de SVG.

## 5. Requisitos e testes

| Id | Requisito verificável | Teste |
| :-- | :-- | :-- |
| RF-rp-01 | O texto do artigo é o da fonte, palavra por palavra | `tests/riscos-de-produto.spec.js` compara as palavras de `#artigo` com `content/artigos/riscos-de-produto.md` |
| RF-rp-02 | Toda citação `[n]` leva a uma das 8 fontes, e toda fonte é citada | idem |
| RF-rp-03 | O vídeo só carrega `youtube-nocookie.com` depois do clique; sem JavaScript vale o link "Abrir no YouTube" | idem |
| RF-rp-04 | Nenhum resto de exportação: sem `utm_source`, sem `google.com/s2/favicons`, sem "+1" depois do nome da fonte | idem |
| RF-rp-05 | Checklist: 18 caixas nativas, com rótulo; o contador muda ao marcar; "Reiniciar" desmarca tudo. Sem JavaScript as caixas funcionam e os botões ficam ocultos | idem |
| RF-rp-06 | Recibo de risco: 5 riscos, cada um com campo de evidência e classificação com rótulo; o contador de "evidência válida" e de "não examinados" muda com a escolha | idem |
| RF-rp-07 | Nada do que a pessoa escreve sai da página: sem envio, sem armazenamento | revisão do código (`src/js/riscos-de-produto.js` não usa `fetch`, `localStorage` nem formulário com `action`) |
| RF-rp-08 | Funciona com teclado, a 320 px sem rolagem horizontal e com movimento reduzido | idem, mais a varredura axe |

## 6. Evidências

Fontes consultadas em 30/12/2026. São as oito da descrição do vídeo.

| Afirmação do rascunho | Fonte | Resultado |
| :-- | :-- | :-- |
| Quatro riscos, perguntas e responsáveis | SVPG, Four Big Risks (4/12/2017) | Confere. Acrescentado: "enfrentar os grandes riscos cedo, em especial valor e negócio". |
| Quinto risco, ético (2020) | SVPG, Coaching – Ethics (28/1/2020) | Confere. **Corrigido:** o rascunho dizia "sem papel exclusivo definido por Cagan". Cagan diz que a ética vale para todas as pessoas da empresa e que o PM tem responsabilidade especial. Acrescentado o motivo dele: raramente há um responsável explícito pela ética. |
| Problemas comuns (2019) | SVPG, More PM Problem Areas (16/1/2019) | Confere. Acrescentado "captura de valor, e não criação de valor". |
| Double Diamond | Productboard (19/3/2025) | **Corrigido:** o rascunho usava as etapas Discover, Define, Develop, Deliver, que a página não cita. A Productboard lista Compreender, Definir, Idear, Prototipar e Testar. A tabela usa essas etapas. |
| Dual Track Agile | Productboard | **Corrigido:** a página não usa o termo. Ela diz que a descoberta é uma segunda trilha, que complementa e antecede a entrega. O texto atribui só isso à fonte. |
| Dados da CB Insights | Specky (16/10/2026, atualizado em 30/12/2026) | **Corrigido:** 431 empresas encerradas desde 2023, causas identificadas em 385; 43% e 19% conferem. O rascunho atribuía o estudo a "CB Insights (2026)"; a data do estudo não está na Specky. Fonte secundária, sem conferência na CB Insights. |
| Recibo de risco e as quatro classificações | Specky | Confere. A data de atualização mudou para 30/12/2026. |
| IA e protótipos | Specky | Acrescentado: "a IA tornou barato provar a viabilidade técnica". |
| Cinco passos, Teresa Torres, trio, árvore de oportunidades, seguir/ajustar/abandonar | Gestão de Produto (Sergio Torres, revisado em 8/12/2026) | Confere. Autor acrescentado à referência. |
| Granularidade, atributos e ciclo da ideia | Atlassian | Conferido na versão em inglês do manual; a versão em português não abriu (rede da nuvem). **Corrigido:** "Pedras" passa a "investimentos médios, com menos riscos" e "Pedrinhas" a "investimentos pequenos e, em geral, simples", como na fonte. |
| Definição de Cagan e "risco de execução" | dti digital (5/7/2021, atualizado em 16/9/2025) | O rascunho dizia que só a introdução abriu. Nesta consulta a página abriu inteira. Acrescentadas duas frases com a fonte [8]. |

Não verificado: o estudo original da CB Insights; a versão em português da página da Atlassian.

## 7. Decisões pendentes do Issei

| Id | Decisão | Proposta |
| :-- | :-- | :-- |
| D-rp-1 | Endereço, pilar, natureza e temas | `/riscos-de-produto`, p1 Fundação, estudo, `gestao-e-estrategia` e `dados-e-decisao`. Trocar depois é só mudar o YAML e rodar `npm run gen`. |
| D-rp-2 | Correções da seção 6 no texto | Aceitar no merge. Cada uma está acima, com a fonte. |
