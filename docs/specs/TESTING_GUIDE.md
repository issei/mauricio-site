# Guia de testes

**Revisão:** 24/12/2026. Os exemplos vêm dos testes que existem no repositório.

## Que teste escrever

| Pergunta | Teste | Onde |
| :-- | :-- | :-- |
| A regra ou o cálculo está certo? | `node:test`, sem navegador | `tests/<nome>.test.mjs` |
| O arquivo gerado bate com a fonte? | `--check` do gerador e `node:test` | `tests/*.gen.test.mjs` |
| A página carrega, responde e é acessível? | Playwright com axe | `tests/<slug>.spec.js` |
| Funciona sem JavaScript, no celular? | Playwright, projetos `no-js` e `mobile` | arquivos `.nojs.spec.js` e `.mobile.spec.js`, listados em `playwright.config.js` |

Prefira o teste mais simples que pega o defeito. O `node:test` leva segundos; o Playwright leva minutos.

## Regras

1. **Toda página tem teste**: resposta 200, um `<h1>`, canonical, axe sem violação grave e sem rolagem horizontal. Exemplo: `tests/rattle-verificacao-formal.spec.js`.
2. **Um teste por promessa da spec**, com o id do requisito no comentário.
3. **Teste o contrato, não a frase.** Prefira `data-state`, papel e nome acessível.
4. **Derive o esperado da fonte.** Conte os nós do YAML em vez de escrever o número. Mantenha as invariantes: slug único, arquivo existente, nada faltando.
5. **Espere uma condição, não um tempo.**
6. **Não pule teste para passar.** Se o teste está errado, corrija e explique no PR.
7. Correção de defeito começa por um teste que falha.

## Acessibilidade

- `tests/_helpers/axe.js` roda o axe na página; `scripts/a11y-sweep.mjs` mede todas contra o build.
- A dívida conhecida está em `tests/a11y/baseline.json` e só desce.
- O teste automático não substitui teclado e leitor de tela. O que falta verificar está no [`REPORT.md`](../../REPORT.md).

## Performance

`scripts/perf-budget.mjs` reprova recurso de terceiro que bloqueia a primeira pintura e CSS compilado no navegador.

## Comandos

```bash
npm run gate                                       # páginas alteradas
node --test tests/governanca.test.mjs              # um arquivo de invariantes
npx playwright test tests/index.spec.js --project=chromium
npx playwright test --ui
```

---

## CI/CD Integration

### GitHub Actions Workflow

Fonte da verdade: [`.github/workflows/quality-gate.yml`](../../.github/workflows/quality-gate.yml).

| Job | O que roda | Paralelismo |
| :--- | :--- | :--- |
| `static` | `node scripts/quality-gate.mjs --no-e2e`: build, geradores `--check`, i18n, `audit-site`, `node --test`, varredura a11y (catraca), a11y estático, perf | 1 runner, em paralelo aos shards |
| `e2e` | `npx playwright test --shard=i/n` por navegador, com pesos (`PWTEST_SHARD_WEIGHTS`): chromium (+mobile, no-js) 2, firefox 3, webkit 4, e os testes `@lento` 3 | 12 runners × 2 workers (na camada fast, os de firefox/webkit pulam) |
| `report` | `playwright merge-reports` dos blobs → artefato `playwright-report` | — |
| `gate` | Check único: verde só se `static` e todos os shards passaram. Não bloqueia o deploy (D3) | — |

**Camadas (por projeto Playwright, não por tag):**

| Gatilho | Camada | Projetos |
| :--- | :--- | :--- |
| `pull_request` | `fast` | `chromium`, `mobile`, `no-js` |
| `push` na `main`, nightly (03:00 BRT), manual | `full` | + `firefox`, `webkit` |

Regressão exclusiva de Firefox/WebKit aparece no push da `main` ou no nightly, não no PR.
Para cobrar os 3 navegadores antes do merge, rode `npm run gate -- --full` localmente.

### Gate local: escopo por impacto

Plano, medições e decisões: [`QUALITY_GATE_PARALELO.md`](QUALITY_GATE_PARALELO.md).

| Comando | Escopo |
| :--- | :--- |
| `npm run gate` | **Impacto**: compara com `origin/main`; Chromium (+ `mobile`/`no-js` se a página tiver), só as specs das páginas alteradas e as transversais filtradas por `GATE_PAGES`; varredura a11y só dessas páginas. Arquivo compartilhado (CSS/JS global, config, helpers de teste, `package.json`…) escala sozinho para **tudo**. |
| `npm run gate -- --full` | Tudo, 5 projetos (o gate de antes). `CI=true` também força. |
| `npm run gate -- --paginas devin,index` | Impacto forçado nessas páginas. |
| `npm run gate -- --leve` | No escopo "tudo", só o Chromium (usado pelo hook de Stop). |

As etapas rodam em paralelo (as que leem `dist/` esperam o build) e o gate continua
fail-closed: a primeira falha encerra as demais. No fim, ele imprime o tempo de cada
etapa e o que **não** rodou.

Spec transversal nova (que visita várias páginas) declara cada teste com
`testDoGate(test, 'pagina')(titulo, fn)` de `tests/_helpers/gate.js` e entra em
`TRANSVERSAIS` de `scripts/gate/impacto.mjs`.

Reproduzir um shard: `CI=1 npx playwright test --shard=3/4 --grep-invert @lento --project=webkit` (ou `--grep @lento --shard=2/2`).

Teste com mais de ~20 s no CI leva `{ tag: '@lento' }`: o sharding corta a lista por contagem, e testes longos juntos desequilibram um shard.
