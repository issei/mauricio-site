---
name: new-page
description: Use quando o Issei pedir uma página nova em src/*.html (artigo, estudo, proposta ou área de conteúdo).
disable-model-invocation: true
---

# new-page — criar uma página

A página nasce da spec aceita. O comando `npm run nova-pagina` cria os arquivos e roda os geradores; você escreve o texto, os testes da spec e as notas.

Leia antes [`AGENTS.md`](../../../AGENTS.md) e [`mauricio-site-patterns`](../mauricio-site-patterns/SKILL.md).
**Página completa de referência:** Rattle (`docs/specs/pages/rattle-verificacao-formal/SPEC.md`, `src/rattle-verificacao-formal.html` e `tests/rattle-verificacao-formal.spec.js`).

## 1. Spec e decisões do Issei

```bash
npm run nova-pagina -- <slug>     # sem spec: cria docs/specs/pages/<slug>/SPEC.md e para
```

Preencha a spec, inclusive o bloco `pagina`. São do Issei: slug, título, pilar, natureza e temas. Proponha um valor e pergunte.
Com o aceite, escreva no status a data e as palavras dele: `aceita, 24/12/2026, "pode fazer"`. **Não marque o aceite por conta própria.**

O texto-fonte do artigo fica em `content/artigos/<slug>.md`, sem alteração.

## 2. Criar

```bash
npm run nova-pagina -- <slug>     # com a spec aceita: cria a página e roda os geradores
```

O comando confere tudo antes de gravar e não sobrescreve nada. Ele cria:

- `src/<slug>.html` e `src/<slug>.css`, com cabeçalho, consentimento e marcadores no lugar;
- `tests/<slug>.spec.js`, com o mínimo de toda página;
- o nó em `specs/ecosystem.nav.yaml`, com nova `meta.version`;
- a entrada em `scripts/seo/pages.mjs`;
- a imagem de compartilhamento. Na nuvem, use `PW_CHROMIUM=/opt/pw-browsers/chromium`.

## 3. Escrever

1. Troque cada `[ESCREVER: …]` da página. O gate reprova enquanto sobrar um.
2. Em `scripts/seo/pages.mjs`, acrescente resumo (`tldr`), perguntas (`faq`) e fontes (`citation`) se a spec pedir. Os campos estão no topo do arquivo.
3. Escreva um teste para cada requisito da spec.
4. Rode `npm run gen`. Rode de novo sempre que mudar texto, YAML ou `pages.mjs`.

| Cuidado | Regra |
| :-- | :-- |
| Movimento | respeite `prefers-reduced-motion` |
| Texto em figura | HTML, não `<svg>`: o tradutor não lê texto dentro de SVG |
| Marcadores `SITE-HEADER`, `NATUREZA`, `CONTINUACAO`, `AEO` | não apague nem escreva entre eles |

## 4. Tradução e PR

1. Nota no `REPORT.md` com o que foi verificado, e `npm run gate -- --paginas <slug>`.
2. Commit `feat: …`. Sem o Argos na máquina, ponha `[i18n-sync]` na mensagem, envie a branch, espere o workflow e rode `git pull`.
3. Rode a skill [`ship-page`](../ship-page/SKILL.md).

## Erros comuns

| Erro | Efeito |
| :-- | :-- |
| Escrever o cartão em `src/catalogo.html` | O gerador apaga, e o gate reprova |
| Abrir o PR antes dos espelhos | O gate não roda sobre o commit do robô |
| Mudar interface sem atualizar o `REPORT.md` | O gate estático acusa relatório vencido |
