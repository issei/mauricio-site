---
id: SX_bgp6Dpxw
slug: rattle-uma-linguagem-de-programacao-experimental-da
status: ficha
temas:
  - especificacao-e-desenvolvimento
  - ferramentas-de-ia
pagina: /rattle-verificacao-formal
youtube:
  titulo: Rattle, uma linguagem de programação experimental da Anthropic
  publicado_em: 2026-12-19
  duracao: PT9M25S
  descricao: |-
    Neste vídeo, explicamos como funciona a Rattle, uma linguagem de programação experimental da Anthropic com sintaxe semelhante à do Rust e tipagem dependente, projetada para verificação formal ponta a ponta até os bytes executáveis em processadores x86.

    O projeto combina três pilares principais:
    - Linguagem Rattle: traz posse única, empréstimos e tipos lineares por padrão, substituindo checagens em tempo de execução (como estouro aritmético e limites de índices) por obrigações de prova em tempo de compilação. Também permite iniciar sem provas manuais usando o dialeto Rust.
    - Assistente de provas AnTT: uma teoria de tipos dependentes com sintaxe inspirada em Agda e núcleo cúbico cartesiano, onde são escritos os contratos (requires e ensures) e as provas formais.
    - Modelo formal x86 e Linux: os contratos sobre a representação intermediária (MIR) são levados até o executável final por backends verificados, com um modelo executável capaz de rodar Linux e aplicações reais de espaço de usuário.

    Aviso importante: a Rattle é uma prévia de pesquisa (research preview) sem auditoria de segurança, possui falhas conhecidas e não é recomendada para uso em produção ou verificação de código não confiável.

    Fontes oficiais citadas:
    Repositório principal (anthropics/rattle): https://github.com/anthropics/rattle
    Guia da linguagem Rattle (GUIDE.md): https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md
    Primer do assistente de provas AnTT (primer.md): https://github.com/anthropics/rattle/blob/main/antt/docs/primer.md
    Resumo do modelo de ameaças (THREAT_MODEL.md): https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md
    Detalhes do modelo de ameaças (THREAT_MODEL_DETAILS.md): https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL_DETAILS.md
    Trabalhos relacionados (RELATED_WORK.md): https://github.com/anthropics/rattle/blob/main/rattle/RELATED_WORK.md
    Bibliografia e fontes do AnTT (sources.md): https://github.com/anthropics/rattle/blob/main/antt/docs/sources.md

    #Rattle #Anthropic #VerificacaoFormal #AnTT #ProgramacaoDeSistemas #Rust #TeoriaDeTipos #Compiladores #SegurancaDeSoftware #MetodosFormais #x86 #EngenhariaDeSoftware #CodigoVerificado #IA #OpenSource
  miniatura: https://i.ytimg.com/vi/SX_bgp6Dpxw/maxresdefault.jpg
  visualizacoes: 0
  playlists: []
  legenda: automatica
  links_descricao:
    - https://github.com/anthropics/rattle
    - https://github.com/anthropics/rattle/blob/main/rattle/docs/GUIDE.md
    - https://github.com/anthropics/rattle/blob/main/antt/docs/primer.md
    - https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL.md
    - https://github.com/anthropics/rattle/blob/main/rattle/docs/THREAT_MODEL_DETAILS.md
    - https://github.com/anthropics/rattle/blob/main/rattle/RELATED_WORK.md
    - https://github.com/anthropics/rattle/blob/main/antt/docs/sources.md
  coletado_em: 2026-12-19T13:31:53Z
---
