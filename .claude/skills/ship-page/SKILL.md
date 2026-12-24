---
name: ship-page
description: Use quando a mudança no site estiver pronta e for hora de conferir, enviar a branch e abrir o PR.
disable-model-invocation: true
---

# ship-page — conferir e abrir o PR

O merge na `main` publica o site, e o merge é do Issei. Seu trabalho termina num PR que diz a verdade sobre o que rodou.

## 1. Conferir

```bash
git fetch origin main
git diff --name-only origin/main...HEAD
npm run gate                     # ou -- --no-e2e, se a máquina não roda o Playwright
npm run i18n:check
```

Falhou? Veja [`run-quality-gate`](../run-quality-gate/SKILL.md). Espelho velho? Veja [`sync-i18n`](../sync-i18n/SKILL.md).

Para cada página alterada, o que o gate não vê:

- [ ] O texto diz o que a fonte diz.
- [ ] A página funciona no teclado e a 390 px de largura. Olhe uma captura.
- [ ] Página pública nova está no YAML; página não listada tem `noindex`.

## 2. Classificar o risco

R1, R2 ou R3, pela tabela do [`AGENTS.md`](../../../AGENTS.md), seção 6. R3 para aqui: peça autorização antes.

## 3. Enviar

```bash
git push -u origin <sua-branch>
```

Se a mensagem do último commit tem `[i18n-sync]`, espere o workflow e rode `git pull` antes de abrir o PR.

Preencha `.github/pull_request_template.md`: o que muda, risco, como voltar atrás, o que rodou, **o que não rodou** e pendências. Abra como pronto para revisão.

## 4. Depois do merge

1. Veja o workflow de deploy. A última etapa confere o site no ar.
2. O Quality Gate completo roda depois, em paralelo. Se falhar, abra um PR de correção.
3. Deploy ruim no ar: Actions → Deploy → Run workflow, com o `sha` anterior.
