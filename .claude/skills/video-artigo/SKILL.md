---
name: video-artigo
description: Escreve o rascunho do artigo de um vídeo do YouTube a partir da transcrição (content/videos/<id>.md), com âncora de minuto em todo parágrafo e fontes só da descrição do vídeo ou de páginas lidas na sessão. Use ao preparar, revisar e publicar um lote de artigos da fase 2 (SDD-fase-2 §7 e §11). Quem escreve não aprova: só publica depois de dois revisores independentes.
---

# video-artigo — rascunho de artigo a partir do vídeo

Fonte de verdade: [`docs/specs/pages/videos-youtube/SDD-fase-2.md`](../../../docs/specs/pages/videos-youtube/SDD-fase-2.md).
O rascunho fica só no arquivo de conteúdo. Enquanto o `status` for `rascunho`,
o site mostra a ficha, igual a antes. A publicação segue o "Lote autônomo", abaixo.

## Antes de começar

1. Leia a skill `ptbr-controlado`: o artigo segue o PT-BR controlado.
2. Confira que o vídeo tem transcrição: `youtube.legenda` é `automatica` ou
   `manual`, e existe `content/videos/<id>.transcricao.vtt`. Sem transcrição,
   pule o vídeo e diga isso no PR.

## Para cada vídeo do lote

1. **Leia tudo.** A transcrição inteira (o `.vtt`) e o bloco `youtube:`
   (título, descrição, `links_descricao`, `duracao`). Não escreva a partir do
   título.
2. **Escreva `resumo`.** Duas ou três frases, sem âncora. Aparece no topo da
   página e na meta description.
3. **Escreva o corpo**, abaixo do frontmatter:
   - títulos `##` para as seções e `###` só dentro de "Perguntas frequentes";
   - parágrafos curtos e listas; sem HTML e sem imagens;
   - **todo parágrafo e todo item de lista tem ao menos uma âncora** `[mm:ss]`
     (ou `[h:mm:ss]`), no fim da frase que ela sustenta;
   - a âncora aponta para o momento em que o vídeo diz aquilo. Copie o minuto
     da *cue* do `.vtt`; não estime;
   - seção opcional `## Perguntas frequentes`, com perguntas `###` e respostas
     curtas com âncora. Ela vira `FAQPage` no JSON-LD.
4. **Não acrescente fato que o vídeo não diz.** Contexto de fora do vídeo só
   entra com fonte. Na dúvida, deixe de fora.
5. **Fontes.** Proponha fontes **somente** a partir de `links_descricao` ou de
   páginas que você abriu e leu nesta sessão. Para cada uma:
   ```yaml
   fontes:
     - url: https://...
       titulo: "Título como está na página da fonte"
       sustenta: "Qual afirmação do artigo esta fonte sustenta."
       verificada: false
   ```
   Toda fonte nasce `verificada: false`. Só vira `true` depois que o revisor de
   fontes abrir a página e aprovar.
6. **Status.** `status: rascunho`. Não preencha `revisado_por` nem
   `revisado_em`. Confira os `temas` contra `content/temas.yml`.
7. **Confira.** Rode `node scripts/gen-videos.mjs --check` e corrija até não
   sobrar aviso deste vídeo, exceto os que dependem da revisão (fonte
   `verificada: false`, `revisado_por`, `revisado_em`).

## O que o gerador confere (e o que não confere)

A âncora precisa ter uma *cue* que começa até 30 s antes ou 10 s depois do
minuto citado, e não pode passar do fim do vídeo. Isso garante que o trecho
existe. **Não** garante que o trecho diz o que a frase afirma: releia cada
parágrafo contra o trecho antes de entregar.

## Lote autônomo

Regras e condições de parada: SDD-fase-2 §11. Um lote por vez, até o fim.

1. **Planejar.** `node scripts/videos/lote.mjs fila 5`. Branch `claude/videos-lote-<n>` a partir da
   `main` atual.
2. **Escrever** os 5 rascunhos, como acima.
3. **Revisar.** Para cada artigo, dois subagentes novos. Passe só o caminho dos arquivos e o texto
   abaixo; não passe a sua opinião nem o que você corrigiu.
   - **Transcrição:** "Leia o artigo e a transcrição inteira. Para cada frase do resumo, do corpo e
     das perguntas, ache o trecho que a sustenta. Aponte: número, nome ou data diferente; afirmação
     que o vídeo não faz; certeza maior que a do vídeo; causa ou autoria trocada; minuto que aponta
     para outro assunto; fato de fora do vídeo sem fonte. Procure erros; não elogie."
   - **Fontes:** "Abra cada URL de `fontes`. Confira título, autor, data e cada afirmação de
     `sustenta` contra a página. Confira também cada frase do artigo que cita ou usa a fonte. Página
     que não abre é reprovação. Sem fontes: diga se alguma frase apresenta fato externo como certo."
   - Os dois respondem `{ "veredito": "aprovado"|"reprovado", "achados": [{ "trecho", "problema",
     "evidencia" }] }`.
4. **Corrigir** e mandar de novo a revisores novos. Máximo de 2 rodadas; depois disso o artigo
   volta para `rascunho` e sai do lote.
5. **Selar.** Marque as fontes `verificada: true`, `status: publicado`, `revisado_por` com o texto de
   `REVISADO_POR` (`scripts/videos/lote.mjs`) e `revisado_em` com a data de hoje. Junte os dois
   relatórios em `{ transcricao, fontes, rodadas }`, com `pendentes: []`, e rode
   `node scripts/videos/lote.mjs selar <id> <relatorio.json>`.
6. **Gerar e enviar.** `npm run gen`, `node --test tests/videos.*.test.mjs`, commit com
   `[i18n-sync]`, push. Espere o workflow do Argos, rode `git pull` e só então abra o PR.
7. **Merge.** `node scripts/videos/lote.mjs merge <pr>`. Nunca use `gh pr merge` direto nem mude o
   script para fazer um lote passar.
8. **Conferir no ar.** `node scripts/videos/lote.mjs no-ar <sha do merge> <id...>`, em segundo plano.
9. **Reavaliar.** O que os revisores acharam mais de uma vez? Se for padrão, ajuste a seção
   "Erros já vistos" num PR separado. A cada 3 lotes, faça a auditoria do §11.

## Erros já vistos

Achados que revisores novos repetiram (lote de 2026-12-28, 4 de 5 artigos reprovados em 2 rodadas):

- **Âncora no começo de um bloco.** Ancorar no início de um trecho de 20 s, e não na *cue* em que
  a frase começa, leva a âncora até 20 s antes da fala, às vezes no assunto anterior. O gerador
  aceita; o revisor reprova. Use o tempo da *cue* exata.
- **Artigo sem fontes sem atribuição.** Toda afirmação do corpo e das perguntas diz que vem do
  vídeo ("segundo o vídeo", "o vídeo diz", "para o vídeo"), inclusive definições técnicas e números
  de casos. A atribuição de um parágrafo não cobre o seguinte.
- **Ressalva do vídeo apagada.** "Muitas vezes", "meio", "pode", "só", "precisa ser" ficam no
  artigo. Tirar a ressalva dá certeza maior que a do vídeo.
- **Âncora do vídeo em frase da fonte.** Frase que usa fonte externa não leva âncora do vídeo:
  fica no mesmo parágrafo de uma frase do vídeo que tem a âncora. Não escreva que a fonte
  "confirma" ou "diz o mesmo"; diga o que ela diz, com o qualificador da página.
- **"Descrição do vídeo" no lugar da fala.** A descrição é o texto do YouTube (`youtube.descricao`).
  O que o vídeo fala é "o vídeo diz".
- **Termo técnico ambíguo.** Se o vídeo usa um termo de forma ambígua ou diferente do uso comum
  (exemplo: Bohrbug), deixe o termo de fora em vez de defini-lo sem fonte.

## Não faça

- Não edite o bloco `youtube:` nem o `.vtt`: são da coleta.
- Não aprove o próprio texto, nem assine com o nome do Issei o que ele não leu.
- Não traduza com LLM; o `/en/` sai do Argos.
