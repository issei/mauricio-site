---
name: run-quality-gate
description: Use para rodar o quality gate do site ou quando uma etapa dele falhar, no terminal, no hook Stop ou no CI.
---

# run-quality-gate — rodar e entender o gate

O gate é local, determinístico e para na primeira falha. No fim, ele lista o que **não** rodou: copie essa lista para o PR.

| Situação | Comando |
| :-- | :-- |
| Padrão: páginas alteradas | `npm run gate` |
| Uma página | `npm run gate -- --paginas <slug>` |
| Sem navegador ou máquina fraca | `npm run gate -- --no-e2e` |
| Sem o Argos | `npm run gate -- --i18n-local` (espelho velho vira PENDENTE, não aprovado) |
| Tudo, como no CI | `npm run gate -- --full` |

## Falhou onde

| Etapa | Causa comum | O que fazer |
| :-- | :-- | :-- |
| build | import ou HTML inválido | corrija o arquivo citado |
| gêmeos `.md` | página do sitemap sem `public/<slug>.md` | `npm run gen` |
| artefatos gerados | fonte mudou, saída não | `npm run gen`. Se voltar a falhar, leia a etapa que a mensagem cita |
| espelhos `/en/` | português mudou | skill [`sync-i18n`](../sync-i18n/SKILL.md) |
| coerência global | link quebrado, página órfã, título fora do tamanho | corrija a página ou o YAML |
| invariantes | contrato quebrado | leia o comentário do topo do teste antes de mexer nele |
| Playwright e axe | comportamento, contraste, rótulo, foco | rode só o teste que falhou |
| varredura de acessibilidade | violação nova em relação a `tests/a11y/baseline.json` | corrija a página; o baseline só desce |
| acessibilidade estática | interface mudou depois do `REPORT.md` | atualize o `REPORT.md` com o que foi verificado |
| orçamento de performance | recurso de terceiro bloqueia a página | veja `scripts/perf-budget.mjs` |

## Regras

- Depois de corrigir, rode só o que falhou.
- Três tentativas na mesma falha: pare e relate com a saída do erro.
- Não pule teste, não suba o baseline e não mude a asserção só para passar.
