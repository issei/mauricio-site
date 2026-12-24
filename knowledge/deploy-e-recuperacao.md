---
type: decision
title: "Deploy: publica rápido, recusa o perigoso e tem volta"
description: "O deploy não espera o Quality Gate completo (decisão D3, 24/12/2026). Build sem credencial e publicação são jobs separados; exclusão só do que uma release anterior publicou; retorno por SHA via workflow_dispatch. Versionamento do bucket ligado em 24/12/2026, com 90 dias de retenção: antes disso nada apagado tinha volta."
generated: { by: agent/claude-code, at: "2026-12-24T13:00:00Z" }
---

# Fatos

- Norma: [`docs/specs/CICD_OIDC.md`](../docs/specs/CICD_OIDC.md). Origem: [evolução v2.0](../docs/specs/evolucao-v2/README.md), lote 1 (PR #260).
- Linha de base: os oito deploys de 11 a 20/12/2026 levaram de 93 a 117 s.
- Versionamento e regra de 90 dias: autorizados pelo Issei e aplicados em 24/12/2026. A role de deploy não apaga versão antiga.
- `static/` (áudio e PDF) não está no Git. O versionamento protege contra sobrescrita e exclusão, mas não substitui uma cópia fora do bucket.

# Armadilhas

- `aws s3 sync` pula arquivo de mesmo tamanho com data mais velha. Por isso o envio renova a data de tudo antes.
- `aws s3 sync --delete` direto apaga o que não veio do build. Use `scripts/deploy/publicar.sh`.

# Related Concepts
- [Governança agêntica](governanca-agentica.md): classes de risco e fluxo de PR
