# Evolução v2.0 do site

- [ESPECIFICACAO.md](ESPECIFICACAO.md): texto integral do Issei, 24/12/2026.
- [ARTEFATOS-GERADOS.md](../../ARTEFATOS-GERADOS.md): inventário dos artefatos gerados (AUT-04).

## Estado dos lotes

| Lote | Estado |
| :-- | :-- |
| 1. Segurança e guardrails | Implementado. Falta a evidência da AWS (abaixo) |
| 2. Governança agêntica | A fazer |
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
| CA-07 | Publicação, retorno e objeto removido ensaiados em um S3 simulado (moto). **Falta** confirmar na AWS que a role não apaga versões e ensaiar a função de borda |
| CA-08 | Fila única e recusa de release obsoleta. **Falta** ver dois merges próximos em produção |

## Não verificado

- Versionamento e retenção do bucket, e permissões reais da role. Rode `infra/scripts/inventario-recuperacao.sh`.
- A regra antiga `Bash(node scripts/:*)` foi trocada pela lista de comandos conhecidos. O teste confere a lista, não a ferramenta em execução.

## Linha de base

Os oito deploys de 11 a 20/12/2026 levaram de 93 a 117 segundos, do início ao fim do workflow.
