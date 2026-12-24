# Evolução v2.0 do site

- [ESPECIFICACAO.md](ESPECIFICACAO.md): texto integral do Issei, 24/12/2026.
- [ARTEFATOS-GERADOS.md](../../ARTEFATOS-GERADOS.md): inventário dos artefatos gerados (AUT-04).

## Estado dos lotes

| Lote | Estado |
| :-- | :-- |
| 1. Segurança e guardrails | No ar desde 24/12/2026 (PR #260). Falta corrigir as permissões da role (abaixo) |
| 2. Governança agêntica | Integrado em 24/12/2026 (PR #261) |
| 3. Automação | No ar desde 24/12/2026 (PR #262) |
| 4. Metadados e cartões | Implementado |
| 5. Temas e trilhas | A fazer. A curadoria das trilhas é do Issei |
| 6. Busca | A fazer |
| 7. Navegação transversal | A fazer |

## Lote 1: critérios de aceite

| Critério | Evidência |
| :-- | :-- |
| CA-02 | `tests/stop-gate.test.mjs` |
| CA-04 | `tests/stop-gate.test.mjs`, casos de atualidade |
| CA-05 | `deploy.yml` não depende do gate (`tests/deploy.test.mjs`) |
| CA-06 | Segredo de teste e exclusão indevida reprovados (`tests/deploy.test.mjs`). A role de deploy não aplica infraestrutura do repositório |
| CA-07 | Publicação, retorno e objeto removido ensaiados em um S3 simulado (moto). Na AWS: versionamento ligado com 90 dias (24/12/2026) e role sem `s3:DeleteObjectVersion`. **Falta** ensaiar o retorno da função de borda |
| CA-08 | Fila única e recusa de release obsoleta. **Falta** ver dois merges próximos em produção |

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

As trilhas, que fecham o CA-11, ficam no lote 5.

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
- **Pendente, R3:** a role de deploy é compartilhada com outros sites e tem mais permissão do que a publicação precisa. A correção é uma role só deste site, restrita ao ambiente `production`. Depende do aceite do Issei.

## Primeiro deploy do fluxo novo

Release `3e74fce`, 24/12/2026: publicada, com 9 de 9 verificações no ar.

## Não verificado

- A regra antiga `Bash(node scripts/:*)` foi trocada pela lista de comandos conhecidos. O teste confere a lista, não a ferramenta em execução.

## Linha de base

Os oito deploys de 11 a 20/12/2026 levaram de 93 a 117 segundos, do início ao fim do workflow.
