# Modelo de spec de página

Rode `npm run nova-pagina -- <slug>`: ele cria `docs/specs/pages/<slug>/SPEC.md` a partir daqui. Apague as instruções em itálico.
Com o status `aceita`, o mesmo comando cria a página com os dados do bloco `pagina`.
Exemplo preenchido: [`rattle-verificacao-formal`](pages/rattle-verificacao-formal/SPEC.md).

---

```yaml
id: SPEC-<prefixo>-001
data: <AAAA-MM-DD>
leitor: quem implementa ou revisa a página
status: proposta        # proposta; "aceita, <data>, <palavras do Issei>"; implementada
pagina:                 # npm run nova-pagina lê daqui
  prefixo: ""           # classe CSS, 2 ou 3 letras, que ainda não exista no site
  titulo: ""            # <title>, 10 a 60 caracteres
  h1: ""
  descricao: ""         # meta description, 50 a 160 caracteres; abre a página
  rotulo: ""            # opcional: nome curto, se o h1 for longo
  menu: ""              # até 60 caracteres
  cartao: ""            # catálogo: o que a pessoa encontra, em uma frase
  assunto: ""
  formato: ""           # KINDS em scripts/editorial/editorial.data.mjs
  pilar: ""             # p1 a p4
  natureza: ""          # experiencia, estudo, proposta, experimento ou referencia
  temas: []             # 1 a 3 chaves de content/temas.yml; a primeira é o tema principal
  publicado_em: ""      # AAAA-MM-DD, a data real
  schema: Article       # Article, TechArticle ou ScholarlyArticle
```

## 1. Informações básicas

Pilar, natureza e temas são decisão do Issei.

| Item | Valor |
| :-- | :-- |
| URL | `https://mauricio.issei.com.br/<slug>` |
| Fonte do texto | *`content/artigos/<slug>.md` ou outra. Quem escreveu e quando* |
| Áudio, vídeo, documento | *arquivo, duração medida e origem* |
| Listada? | *sim. Página não listada (`noindex`, fora do YAML) não usa o comando* |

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
