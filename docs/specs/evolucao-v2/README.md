# Evolução v2.0 do site

- [ESPECIFICACAO.md](ESPECIFICACAO.md): texto integral do Issei, 24/12/2026.
- [ARTEFATOS-GERADOS.md](../../ARTEFATOS-GERADOS.md): inventário dos artefatos gerados (AUT-04).

## Estado dos lotes

| Lote | Estado |
| :-- | :-- |
| 1. Segurança e guardrails | No ar desde 24/12/2026 (PR #260). Falta corrigir as permissões da role (abaixo) |
| 2. Governança agêntica | Integrado em 24/12/2026 (PR #261) |
| 3. Automação | No ar desde 24/12/2026 (PR #262) |
| 4. Metadados e cartões | No ar desde 24/12/2026 (PR #267) |
| 5. Temas e trilhas | No ar desde 24/12/2026 (PR #268). Curadoria (4 trilhas e 10 inícios) aceita pelo Issei no mesmo dia |
| 6. Busca | No ar desde 24/12/2026 (PR #269) |
| 7. Navegação transversal | No ar desde 24/12/2026 (PR #270) |

## Lote 1: critérios de aceite

| Critério | Evidência |
| :-- | :-- |
| CA-02 | `tests/stop-gate.test.mjs` |
| CA-04 | `tests/stop-gate.test.mjs`, casos de atualidade |
| CA-05 | `deploy.yml` não depende do gate (`tests/deploy.test.mjs`) |
| CA-06 | Segredo de teste e exclusão indevida reprovados (`tests/deploy.test.mjs`). A role de deploy não aplica infraestrutura do repositório |
| CA-07 | Publicação, retorno e objeto removido ensaiados em um S3 simulado (moto). Na AWS: versionamento ligado com 90 dias (24/12/2026) e role sem `s3:DeleteObjectVersion`. **Falta** ensaiar o retorno da função de borda |
| CA-08 | Fila única e recusa de release obsoleta. Visto em produção: merges próximos publicados em ordem (PRs #271 e #272, e #273 e #274) |
| DEP-12 | `tests/aviso-falha.test.mjs`: a falha do deploy ou do Quality Gate na `main` abre uma issue com commit, relatório, etapa, causa, impacto e correção. **Falta** ver a primeira falha real |

## Lote 2: critério de aceite

| Critério | Evidência |
| :-- | :-- |
| CA-01 | `tests/governanca.test.mjs`: links, caminhos e comandos citados existem; nenhuma skill manda editar gerado nem dar push na `main`; ferramenta opcional tem alternativa. Página piloto criada só pela skill `new-page`, em cópia descartável: geradores em dia e `audit-site` sem erro nela. A imagem OG não foi gerada, porque faltava o navegador na máquina |

## Lote 3: critério de aceite

| Critério | Evidência |
| :-- | :-- |
| CA-03, guard | `tests/guard-protected-files.test.mjs`: gerado inteiro bloqueia, parcial e autoral passam. Agora cobre os gêmeos `public/<slug>.md` |
| CA-03, `gen` estável | `tests/nova-pagina.test.mjs`: em uma cópia descartável, cria uma página pela spec aceita, roda `gen` de novo e nenhum arquivo muda |
| Página piloto | No mesmo ensaio, os testes do catálogo e do esquema passam sem edição. O teste que o modelo cria passou no Chromium, em desktop e celular. Nada fictício entrou em `src/` |

O que a unificação corrigiu:

- `build-aeo.mjs` mudava mais de 30 páginas a cada execução completa. Ele empurrava o bloco para o fim do `<head>` e **apagaria o consentimento padrão de `apresentacao.html`**, que ligaria o Analytics antes do aceite. Agora regrava no lugar, e o consentimento sai da fonte.
- Ele ficava fora do gate. Cinco gêmeos `.md` estavam velhos, sem as correções de texto já feitas nas páginas.
- O catálogo regrava o feed, e o feed lê a data que o `build-aeo.mjs` escreve. A ordem antiga falhava em página nova.

## Lote 4: critério de aceite

| Critério | Evidência |
| :-- | :-- |
| CA-11, recentes | A home e o catálogo leem a mesma função (`scripts/catalogo/metadados.mjs`). `tests/metadados.test.mjs`: publicação nova entra em primeiro sem edição manual |
| CA-11, datas | Página: `datePublished`. Vídeo: data do YouTube; artigo do vídeo: `revisado_em`. São as datas do feed. Sem data, o campo não aparece |
| CA-11, tempo | O cartão mostra o mesmo número da linha "Profundidade" da página, a 200 palavras por minuto |
| NAV-06 | No empate de relevância, a continuação prefere o destino menos indicado e depois o mais recente. De 23 destinos, com até 8 indicações para um só, passou a 28, com até 4 |

Limites da estimativa de leitura:

- Referências, resumo em inglês e transcrição não contam. Código, simulador e vídeo também não.
- "Simulador" e "Narrativa pessoal" ficam sem estimativa.
- Quatro páginas têm um tempo escrito pelo autor no texto, que difere do calculado: `curiosidade-e-investigacao` (14 e 20 min), `engenharia-confianca` (25 e 38 min), `aprendizagem-autorregulada-artigo` (40 e 29 min, porque as referências comentadas não contam) e `aprendizagem-autorregulada` (6 e 5 min). O texto do autor não mudou.

As trilhas, que fecham o CA-11, estão no lote 5.

## Lote 5: contrato e critério de aceite

- **Trilhas:** bloco `trilhas` em `specs/ecosystem.nav.yaml` (2.4.0). Validação INV-9 em `scripts/catalogo/dados.mjs`.
- **Início do tema:** campo `inicio` em `content/temas.yml`. O gerador recusa um início que não existe ou que é de outro tema.
- **Contagem única:** `acervoDoTema()` em `scripts/gen-videos.mjs` alimenta o catálogo e a página do tema. O vídeo que vive em uma página do tema conta uma vez, na página.
- **Âncoras preservadas:** `#projetos`, `#trajetoria` e `#tema-<id>`.
- **O que saiu da tela:** os cartões do catálogo. A mesma informação está na "Lista completa", fechada e presente no HTML.

| Critério | Evidência |
| :-- | :-- |
| CA-09 | `tests/catalogo.gen.test.mjs`: a contagem do catálogo é igual à da página do tema e à lista dela, sem item repetido. `tests/catalogo.spec.js`: caminho do catálogo ao tema |
| CA-10 | `tests/catalogo.spec.js`: altura a 390 × 844, sem rolagem lateral de 320 a 1280 px, teclado, e lista completa sem JavaScript |
| CA-11, trilhas | `tests/catalogo.gen.test.mjs`: ordem do YAML e tempo igual à soma das páginas |

| Altura depois do lote 5 | Celular (390 × 844) | Computador (1440 × 900) |
| :-- | --: | --: |
| Catálogo | 5,0 telas (eram 20,5) | 2,8 telas (eram 10,3) |
| Tema "Engenharia agêntica" | 15,6 telas (eram 27,2) | 7,2 telas (eram 7,1) |

O teste aceita até 5,5 telas, porque os títulos de "Recentes" mudam sozinhos.

## Lote 6: critério de aceite

Contrato: [SDD da busca, §4.0](../arquitetura-informacao/SDD-catalogo-videos-e-busca.md).

| Critério | Evidência |
| :-- | :-- |
| CA-12, relevância | `tests/busca.test.mjs`: consultas reais em PT e EN, com o esperado conferido no acervo |
| CA-12, "ver todos" | `tests/busca.spec.js`: o total anunciado é alcançado, com foco e axe |
| CA-12, ordem | A mesma consulta dá a mesma ordem com o índice invertido. A regra dos grupos está escrita no SDD |

| Busca | Antes | Depois |
| :-- | --: | --: |
| "wcag" | 0 | 4 |
| "prompt" | 3 | 15 |
| "agentes" | 52 | 72, com acesso a todos |
| "snapshot capsule" | 0 | 1 |

## Lote 7: critério de aceite

Contrato: [SDD do cabeçalho, RF-F1b-18 a 20](../arquitetura-informacao/SDD-F1-F1b.md).

| Critério | Evidência |
| :-- | :-- |
| CA-13, caminho | `tests/site-header.gen.test.mjs`: toda página editorial tem o caminho, com temas do YAML e destinos que existem. `tests/site-header.spec.js`: visível e clicável a 320 e 1280 px, em cada tipo de topo |
| CA-13, idioma | O link só existe quando a página equivalente existe, e a volta fecha o par |
| CA-13, cookies | `tests/a11y/consent.spec.js`: o botão fica no fim da página, depois do conteúdo, com 44 px. Fechar a faixa não rola a página |
| CA-14 | O `BreadcrumbList` usa o mesmo tema do caminho visível. HTML, `.md`, RSS, índices e espelhos têm `--check` |
| CA-15 | Nenhum teste saiu. Os de cookies mudaram com a regra: o foco vai ao conteúdo, não ao botão. Firefox e WebKit rodam no CI |

O espelho em inglês deixa de ficar "velho" quando só o cabeçalho gerado muda: `sync-i18n.mjs` não conta esse bloco.

## Resultado final (24/12/2026)

| Medida | Antes | Depois |
| :-- | --: | --: |
| Catálogo no celular | 20,5 telas | 4,9 telas |
| Catálogo no computador | 10,3 telas | 2,8 telas |
| Tema "Engenharia agêntica" no celular | 27,2 telas | 15,9 telas |
| `/videos` no celular | 72,8 telas | 78,4 telas |

`/videos` cresceu porque cada item ganhou data e tempo de leitura. A especificação não pedia uma meta para essa página.

**Falta, e depende de pessoas:** o teste com 3 a 5 visitantes (especificação, §11.3) e a leitura com leitor de tela.

## Medição de partida (24/12/2026, antes do lote 4)

| Medida | Celular (390 × 844) | Computador (1440 × 900) |
| :-- | --: | --: |
| Altura do catálogo | 20,5 telas | 10,3 telas |
| Altura do tema "Engenharia agêntica" | 27,2 telas | 7,1 telas |
| Altura de `/videos` | 72,8 telas | 17,0 telas |

| Busca | Resultados |
| :-- | --: |
| "wcag" | 0 |
| "prompt" | 3 |
| "agentes" | 52, com no máximo 8 por grupo na tela |
| "snapshot capsule" (termo de um artigo) | 0 |

## Inventário da AWS (24/12/2026, só leitura)

- O versionamento nunca tinha sido ligado. Aplicado no mesmo dia com `infra/scripts/ligar-versionamento.sh`.
- Fora de `static/`, nenhum objeto do bucket estava sem dono no manifesto da release.
- **Pendente, R3:** a role de deploy é compartilhada com outros sites e tem mais permissão do que a publicação precisa. A role só deste site, restrita à `main` e ao ambiente `production`, foi criada em 24/12/2026 com o aceite do Issei. Falta trocar o segredo, conferir um deploy e tirar o site da role antiga.

## Primeiro deploy do fluxo novo

Release `3e74fce`, 24/12/2026: publicada, com 9 de 9 verificações no ar.

## Não verificado

- A regra antiga `Bash(node scripts/:*)` foi trocada pela lista de comandos conhecidos. O teste confere a lista, não a ferramenta em execução.

## Linha de base

Os oito deploys de 11 a 20/12/2026 levaram de 93 a 117 segundos, do início ao fim do workflow.
