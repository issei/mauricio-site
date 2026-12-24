---
type: decision
title: "Governança agêntica: AGENTS.md manda, skills operam, knowledge lembra"
description: "Desde 24/12/2026 o AGENTS.md é a única entrada normativa; skills são receitas, knowledge/ é contexto e docs/arquivo/ é histórico. Fluxo: branch e PR, merge do Issei. Ferramentas locais (okf, codegraph, graphicle, rtk) são opcionais. tests/governanca.test.mjs reprova instrução que cita caminho, link ou comando inexistente."
generated: { by: agent/claude-code, at: "2026-12-24T13:00:00Z" }
---

# Fatos

- Norma: [`AGENTS.md`](../AGENTS.md). Requisitos GOV-01 a GOV-09 na [especificação](../docs/specs/evolucao-v2/ESPECIFICACAO.md) §4.2.
- As skills mandavam editar o catálogo gerado e dar push na `main`, e citavam arquivos que não existiam. O teste existe para isso não voltar.
- O estado da construção de `engenharia-agentes-ia` saiu de `.ai/` para [`docs/arquivo/eai-build/`](../docs/arquivo/eai-build/). As specs do LifeOS ficam em [`docs/specs/lifeos/`](../docs/specs/lifeos/000-INDEX.md).

# Lições que continuam úteis

- Tailwind v4 é por página: não há CSS global.
- O contador da `/apresentacao` conta os `.md` de `docs/specs/`. Passar de uma dezena muda a página e pede espelho `/en/` e `REPORT.md`. Documento que não é spec fica em `docs/`.
- `scripts/seo/build-aeo.mjs` sem argumento reescreve mais de 30 páginas. Passe o slug.
- `public/.well-known/agent-skills/` publica uma cópia de `mauricio-site-patterns`, com hash no índice.

# Related Concepts
- [Deploy e recuperação](deploy-e-recuperacao.md): o que o risco R3 protege
