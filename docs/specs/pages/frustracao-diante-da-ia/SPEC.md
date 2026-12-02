---
id: SPEC-fr-001
titulo: Página "O que a frustração diante da IA revela sobre nós?"
data: 2026-12-02
leitor: quem implementa ou revisa a página
padrao_de_redacao: PT-BR controlado (perfil Técnico)
---

# Página "O que a frustração diante da IA revela sobre nós?"

## 1. Informações básicas

- **Arquivos:** `src/frustracao-diante-da-ia.html`, `src/frustracao-diante-da-ia.css`, `src/js/frustracao-diante-da-ia.js`. Prefixo de namespace: `.fr-`.
- **URL:** `https://mauricio.issei.com.br/frustracao-diante-da-ia`
- **Fonte do texto:** `content/artigos/frustracao-diante-da-ia.md`, o artigo do Issei (versão final 3, novembro de 2026), já revisado e validado por ele. A página reproduz o texto sem alteração. Só a forma muda: fórmulas `$N = 210$` viram *N* = 210 e as listas viram `<ol>`/`<ul>`.
- **Áudio:** `static/audio/o-que-a-raiva-da-ia-revela.m4a` no S3 (fora do git, como os outros áudios), 16 min 55 s, AAC mono. Envio: `docs/specs/pages/frustracao-diante-da-ia/upload-audio.sh`. Gerado por IA no NotebookLM a partir do artigo (confirmado pelo Issei em 02/12/2026); a página diz isso no bloco `#ouvir` e avisa que, se o áudio e o texto divergirem, o texto do artigo prevalece.
- **Vídeo:** `pxW2t3E1Wx4` ("O que a frustração com a IA revela sobre nós? | O Espelho da Frustração", 8 min 41 s, publicado em 01/12/2026). A descrição do vídeo cita o artigo como fonte.
- **Catálogo:** nó `frustracao-diante-da-ia` em `specs/ecosystem.nav.yaml` (2.2.0), pilar p1, `kind: "Artigo"`, `natureza: estudo`, temas `aprendizagem-e-mente` e `ferramentas-de-ia`.
- **SEO:** entrada em `scripts/seo/pages.mjs` (`ScholarlyArticle`, `citation` com as 27 referências lidas do próprio `.md`, `AudioObject` em `extraGraph`, `hasMd: true`, OG `public/og-frustracao-diante-da-ia.png`).

## 2. Metacognição de design de conteúdo

Antes do layout, quatro perguntas.

**Quem chega, e por onde?** Três públicos. (1) Quem viu o vídeo no YouTube e quer o argumento inteiro. (2) Quem recebe o link no LinkedIn ou no WhatsApp e decide em segundos se fica. (3) Quem pesquisa o tema e precisa das fontes. O primeiro quer continuidade com o vídeo; o segundo precisa de um gancho; o terceiro precisa de rastreabilidade.

**Qual é o gancho?** A provocação que o próprio artigo chama de "bússola heurística": *se não conseguimos manter discernimento diante de uma máquina que não sente, o que isso revela sobre nós com outras pessoas?*. Ela vai ao lado do título, no primeiro quadro. Mas o artigo insiste que é hipótese, não diagnóstico. Por isso a legenda do quadro já diz isso e aponta a seção 7. Um gancho que prometesse mais do que o texto sustenta trairia o artigo.

**Como encurtar sem reescrever?** O artigo já está validado. A camada de síntese não cria texto novo de argumento: ela **mostra** estruturas que o artigo já tem, com as palavras do artigo. São seis blocos:

1. A tese (duas frases da introdução) e os dois riscos simétricos (culpabilizar a vítima, infantilizar o usuário).
2. As cinco distinções "X não equivale a Y" da seção 3, como cartões.
3. As cinco trajetórias da seção 2.4, com o aviso do próprio autor: classificação analítica, não tipologia validada.
4. As três esferas da Tabela 1 (usuário, fornecedores, organizações).
5. Os seis níveis da seção 6, como uma escada: cada degrau é um fenômeno diferente, e o visual impede ler "desempenho" como "desenvolvimento".
6. A evidência com o alcance de cada estudo: tipo de desenho, *N* e o limite que o artigo declara. É o bloco que trata as referências com mais cuidado, porque separa achado empírico de interpretação.

Fecha com a hipótese aberta da seção 7, em borda tracejada âmbar (sinal visual de "ainda não testado"), e com o percurso das 9 seções, que é o sumário em forma de mapa.

**Onde vão o áudio e o vídeo?** Logo depois do primeiro quadro, lado a lado, com um terceiro cartão para o texto: três portas para o mesmo argumento. Não no fim: quem chegou pelo vídeo procura o vídeo primeiro, e o áudio de 17 minutos é a forma de "ler" o artigo de 40 minutos no trajeto. O vídeo usa fachada: nada do YouTube carrega antes do clique (privacidade e desempenho), como nas páginas de vídeo do site.

**Como as referências são usadas corretamente?** Três garantias, todas testadas:

- Cada citação no texto (por exemplo "Lazarus, 1991" ou "Fan et al., 2025, 2026") é um link para a sua referência, que tem âncora própria (`#ref-<autor>-<ano>`) e fica destacada ao ser alvo.
- O teste confere os dois sentidos: nenhuma citação aponta para uma referência inexistente, e nenhuma das 27 referências fica sem citação.
- Cada DOI e link foi conferido em 2026-12-01 no registro Crossref ou na página do editor (seção 6).

**Como divulgar?** Imagem OG própria com título, tese e as quatro palavras-chave do subtítulo; bloco "Como citar e compartilhar" no fim do artigo, com citação em formato APA, botões de copiar e o menu nativo de compartilhamento quando existe, e links diretos para LinkedIn, WhatsApp e e-mail, que funcionam sem JavaScript e sem script de terceiros.

## 3. Estrutura

1. **Hero:** natureza, H1, subtítulo do artigo, autoria e tempos (texto ~40 min, áudio 17 min, vídeo 9 min), três botões e o quadro da provocação.
2. **Formatos** (`#formatos`): vídeo (`#assistir`), áudio (`#ouvir`) e texto.
3. **Síntese** (`#sintese`): os seis blocos da seção 2, a hipótese aberta e o percurso.
4. **Artigo completo** (`#artigo`): cabeçalho com autor, contato e data; sumário; Resumo; Abstract (`lang="en"`); seções 1 a 9; Tabela 1 com rolagem horizontal acessível; Referências; Como citar e compartilhar.
5. **AEO** (TL;DR e FAQ, frases do artigo) e **continuação**, gerados.

## 4. Requisitos

- RF-fr-01: o texto do artigo na página é o da fonte, palavra por palavra (teste compara as palavras).
- RF-fr-02: citações e referências batem nos dois sentidos; 27 referências.
- RF-fr-03: o vídeo só carrega `youtube-nocookie.com` depois do clique; sem JavaScript vale o link "Abrir no YouTube".
- RF-fr-04: o áudio tem controles nativos e link de download.
- RF-fr-05: copiar e compartilhar não enviam nada; os botões que dependem de JavaScript ficam ocultos sem ele.
- RF-fr-07: durante a leitura do artigo, depois do sumário, um atalho fixo "↑ Sumário" mostra a seção atual e leva de volta ao sumário; sem JavaScript fica oculto.
- RF-fr-06: tema Dark Tech (fundo `#0d1117`, Inter, gradiente `#007bff` → `#8a2be2`); animações só sem `prefers-reduced-motion: reduce`; sem rolagem horizontal em 360 px.

## 5. Teste

`tests/frustracao-diante-da-ia.spec.js`: carrega, um H1, canonical e descrição; 12 seções `##` do artigo; texto igual ao da fonte; citações e referências; áudio; fachada do vídeo; varredura axe.

## 6. Conferência das referências (2026-12-01)

Os 22 DOIs resolvem: 17 conferidos no registro Crossref e 5 na página do editor (Lazarus, Medina, Obiso, Zohar et al. e o DOI do arXiv de Kosmyna et al.). Título, autores, ano, periódico ou anais, volume, número e páginas batem com o artigo. Os 2 links sem DOI também abrem: AISeL (Bellger et al., 2024: experimento 2 × 2 com 210 participantes; a humanidade percebida eleva a confiabilidade e reduz raiva e frustração) e arXiv 2310.13548 (Sharma et al.; os 19 autores conferem; o resumo diz que a bajulação é "provavelmente causada em parte" por julgamentos de preferência humana, o que o artigo já qualifica com "em parte"). Em Kosmyna et al., a v2 (31/12/2025) é a mais recente, e os números (54 e 18 participantes) conferem. As 3 obras sem link (Bjork e Bjork, 2011; Brennan, 1998; Scherer, 2001) são capítulos de livro sem DOI; o capítulo de Bjork e Bjork aparece com os mesmos dados na lista de referências de Zohar et al. (2026). Nenhuma correção foi feita no texto.

Pontos que não foi possível conferir daqui, sem indício de erro: a menção "ICLR 2024" de Sharma et al. (a página da OpenReview pede verificação de navegador) e os números internos dos artigos da ACM e da Wiley (o resumo não abriu; o registro Crossref confere os metadados).

## 7. Fora do escopo

- Espelho `/en/`: sai do `npm run i18n:sync` no notebook do Issei.
- Ficha do vídeo: não existe mais (Issei, 02/12/2026). O `content/videos/pxW2t3E1Wx4.md` tem `pagina: /frustracao-diante-da-ia`, e o `gen-videos` não gera `/videos/<slug>`: o catálogo de vídeos, as prateleiras e as páginas de assunto levam a esta página, com o selo "Artigo". A busca não lista o vídeo à parte, porque a página já entra no índice.

## 8. Revisão de 02/12/2026

O Issei enviou uma revisão editorial e pediu ajustes pontuais. Aplicados:

- Natureza: o catálogo do site continua "Estudo" (pesquisa e investigação), e o topo da página diz "Ensaio analítico, sem pesquisa empírica original", como a nota metodológica.
- Síntese: o bloco de evidências passa a se chamar "Evidências empíricas selecionadas", e o rótulo de Crolic et al. (2022) diz "Artigo com cinco estudos" (eram cinco estudos num só artigo, não o total do bloco).
- Texto do artigo, com o aval do autor: a bajulação é associada a modelos "treinados e alinhados por preferências humanas, como no RLHF", não ao RLHF sozinho; "carga germânica" vira "carga pertinente (*germane cognitive load*)"; a conclusão diz que a frustração "não deve ser tratada apenas como um defeito transitório de engenharia".
- Navegação: atalho "↑ Sumário" com a seção atual (RF-fr-07).

Ficaram para decisão do Issei: compactar a síntese com diagramas novos e publicar a transcrição do áudio.

