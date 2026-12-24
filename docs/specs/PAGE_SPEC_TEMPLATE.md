# Modelo de spec de página

Copie para `docs/specs/pages/<slug>/SPEC.md` e apague as instruções em itálico.
Exemplo preenchido: [`rattle-verificacao-formal`](pages/rattle-verificacao-formal/SPEC.md).

---

```yaml
id: SPEC-<prefixo>-001
titulo: Página "<título>"
data: <AAAA-MM-DD>
leitor: quem implementa ou revisa a página
status: proposta   # proposta, aceita ou implementada, com a data e as palavras do Issei
```

## 1. Informações básicas

| Item | Valor |
| :-- | :-- |
| Slug e URL | `<slug>`, `https://mauricio.issei.com.br/<slug>` |
| Prefixo de classe | `.<xx>-`, que ainda não exista no site |
| Título e descrição | *10 a 60 e 50 a 160 caracteres* |
| Fonte do texto | *`content/artigos/<slug>.md` ou outra. Quem escreveu e quando* |
| Pilar, natureza, temas | *valores do `specs/ecosystem.nav.yaml`; de 1 a 3 temas. Decisão do Issei* |
| Texto do cartão | *o que a pessoa encontra, em uma frase* |
| Data de publicação | *a real. Sem data, deixe "não informada"* |
| Áudio, vídeo, documento | *arquivo, duração medida e origem* |
| Listada? | *sim, ou não (`noindex`, fora do YAML)* |

## 2. Para quem e para quê

*Quem chega, por onde, e o que a pessoa consegue fazer depois de ler. Qual é o maior risco editorial?*

## 3. Estrutura

*Seções na ordem, com o objetivo de cada uma. Diga o que aparece no primeiro quadro no celular.*

## 4. Visual

*Família visual: Dark Tech, salvo decisão registrada (`AGENTS.md`, "Famílias visuais"). Fundo sempre escuro. Figuras em HTML, com texto real.*

## 5. Requisitos e testes

| Id | Requisito verificável | Teste |
| :-- | :-- | :-- |
| RF-<xx>-01 | | |

*Inclua: funciona sem JavaScript, com teclado, com movimento reduzido e a 320 px de largura.*

## 6. Evidências

*Afirmação que precisa de fonte, a fonte e a data da consulta. O que não foi verificado.*

## 7. Decisões pendentes do Issei

*Uma por linha, com a sua recomendação.*
