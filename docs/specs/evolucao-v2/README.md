# Evolução v2.0 do site

- [ESPECIFICACAO.md](ESPECIFICACAO.md): texto integral do Issei, 24/12/2026.
- [ARTEFATOS-GERADOS.md](../../ARTEFATOS-GERADOS.md): inventário dos artefatos gerados (AUT-04).

## Estado dos lotes

| Lote | Estado |
| :-- | :-- |
| 1. Segurança e guardrails | No ar desde 24/12/2026 (PR #260). Falta corrigir as permissões da role (abaixo) |
| 2. Governança agêntica | Implementado |
| 3. Automação | A fazer |
| 4. Metadados e cartões | A fazer |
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
