---
name: build-eai-section
description: Use para mudar ou acrescentar uma seção da página engenharia-agentes-ia (src/engenharia-agentes-ia.html).
---

# build-eai-section — mudar uma seção de engenharia-agentes-ia

A página está publicada. A construção original terminou; o registro dela está em `docs/arquivo/eai-build/`.

1. **Spec.** Leia só o documento da seção em `docs/specs/pages/engenharia-agentes-ia/`. Se o pedido muda o requisito, mude a spec primeiro.
2. **Teste.** Em `tests/engenharia-agentes-ia.spec.js`, escreva os três casos: uso normal; sem JavaScript, com movimento reduzido e em tela pequena; teclado e equivalente textual. Teste atributo (`data-state`), não frase.
3. **Código.** `src/engenharia-agentes-ia.html`, o CSS de mesmo nome e `src/js/eai*.js`. Lógica pura fica no módulo `-model` ou `-rules`, com teste em `tests/eai.test.js`.
   - Cores só pelos tokens `--eai-*`.
   - Biblioteca nova pede ADR. O editor BPMN foi adiado em `docs/decisions/ADR-eai-002-fluxos-em-svg-sem-bpmnjs.md`.
   - Toda animação ensina algo e respeita `prefers-reduced-motion`.
4. **Conferir e abrir o PR.** Skill [`ship-page`](../ship-page/SKILL.md).

Os nomes de pasta que aparecem na anatomia do repositório (como a pasta de estado do agente) são conteúdo didático da página, não a estrutura deste repositório.
