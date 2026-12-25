---
id: ztGM0zFehbQ
slug: engenharia-de-prompts
status: publicado
temas:
  - ferramentas-de-ia
  - engenharia-agentica
resumo: "O vídeo apresenta a engenharia de prompts: a diferença entre pedido vago e instrução específica, os ingredientes de um bom prompt (tarefa, contexto, exemplos e formato), as instruções de sistema, zero-shot e few-shot, a cadeia de pensamento e suas variações, o RAG, o interesse medido no Prompt Engineering Guide e a automação com otimizadores de prompt."
fontes:
  - url: https://github.com/dair-ai/Prompt-Engineering-Guide
    titulo: "dair-ai/Prompt-Engineering-Guide"
    sustenta: "Repositório da DAIR.AI no GitHub (licença MIT), com guias, artigos, aulas e notebooks sobre engenharia de prompts, engenharia de contexto, RAG e agentes de IA. Sustenta o guia com zero-shot, few-shot, cadeia de pensamento e geração aumentada por recuperação e mostra 80 mil estrelas na cópia lida (11/2026); o vídeo, mais antigo, cita mais de 65 mil."
    verificada: true
  - url: https://docs.cloud.google.com/gemini/platform/models/prompts/prompt-optimizer
    titulo: "Optimize prompts | Gemini platform | Google Cloud Documentation"
    sustenta: "Documentação do Google Cloud. Sustenta que o otimizador de prompts melhora de forma automática o desempenho dos prompts ao reescrever as instruções de sistema, com um otimizador zero-shot, para um prompt em tempo real, um few-shot, que refina as instruções a partir de exemplos de respostas que não atenderam ao esperado, e um orientado a dados, que roda o modelo em exemplos rotulados e pontua as respostas com métricas definidas pela pessoa."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: Engenharia de Prompts
  publicado_em: 2025-10-23
  duracao: PT5M5S
  descricao: |-
    **A habilidade mais importante para o futuro da IA não é ter respostas, mas saber fazer as perguntas! 💡 Descubra o que é a Engenharia de Prompts e como usar a Inteligência Artificial do jeito certo.**

    Neste vídeo essencial, mergulhamos na arte e ciência do **Prompt Engineering** (Engenharia de Prompts). Você vai aprender a criar comandos super específicos para extrair resultados incríveis de modelos como GPT e outros. Entenda a diferença entre um pedido vago e uma "receita" de prompt que funciona, explorando desde a estrutura básica (Contexto, Tarefa, Formato) até técnicas avançadas que fazem a IA raciocinar, como a **Chain of Thought (CoT)**.

    Se você quer parar de receber respostas genéricas e começar a usar a IA como uma ferramenta estratégica, este vídeo é para você.

    ### 📌 **Neste Vídeo:**

    * **[00:00:00]** Introdução: A importância de fazer a pergunta certa.
    * **[00:00:49]** O que é Engenharia de Prompts (e a analogia do pedido específico!)
    * **[00:00:55]** A Receita de um Bom Prompt: Estrutura Essencial (Tarefa, Contexto, Formato).
    * **[00:01:30]** Instruções de Sistema: Criando a "personalidade" da IA.
    * **[00:01:57]** Few-Shot vs. Zero-Shot: A chave para respostas consistentes.
    * **[00:02:26]** Chain of Thought (Cadeia de Pensamento): Ensine a IA a Raciocinar.
    * **[00:03:06]** Técnicas Avançadas (RAG, CoT Contrast e Mais).
    * **[00:04:08]** O Futuro: Fadiga de Prompt e Automação (Vertex AI Prompt Optimizer).

    ---

    👍 Gostou do conteúdo? Deixe seu like, compartilhe com quem precisa aprender a usar a IA de verdade e inscreva-se no canal para mais dicas de tecnologia e futuro!

    ### **#Tags**

    #EngenhariaDePrompts #PromptEngineering #InteligenciaArtificial #IA #GPT #ChatGPT #Prompt #ChainOfThought #RAG #FuturoDoTrabalho #Tecnologia #ComoUsarIA

    ***

    **URL do Vídeo:** [https://www.youtube.com/watch?v=ztGM0zFehbQ](https://www.youtube.com/watch?v=ztGM0zFehbQ)
  miniatura: https://i.ytimg.com/vi/ztGM0zFehbQ/maxresdefault.jpg
  visualizacoes: 15
  playlists: []
  legenda: automatica
  links_descricao:
    - https://www.youtube.com/watch?v=ztGM0zFehbQ](https://www.youtube.com/watch?v=ztGM0zFehbQ
  coletado_em: 2026-11-07T22:16:07Z
---
## A pergunta certa

E se a habilidade mais importante do futuro não for ter todas as respostas, mas saber fazer as perguntas certas [00:00]? O vídeo trata da arte e da ciência de conversar com a inteligência artificial: a engenharia de prompts [00:00].

A abertura usa o pedido de drink de James Bond como analogia [00:00]. É a diferença entre pedir um café e pedir um latte de aveia com uma dose extra de espresso [00:21]. O pedido vago dá um resultado genérico; a instrução específica dá exatamente o que se quer [00:42]. Essa é a essência da engenharia de prompts [00:42].

## A receita de um bom prompt

O segredo é pensar no prompt como uma receita, com ingredientes essenciais [00:42]:

1. Tarefa: o que se quer que a IA faça, de forma simples e direta [01:03].
2. Contexto: informação de fundo para refinar o pedido [01:03].
3. Exemplos: para mostrar exatamente o que se espera [01:03].
4. Formato: como a resposta deve ser entregue [01:23].

Um jeito forte de dar contexto são as instruções de sistema: as regras do jogo definidas antes da conversa começar [01:23]. Por exemplo, "aja como um especialista em história medieval" ou "responda só em forma de haicai". Elas criam a personalidade da IA antes da primeira pergunta [01:44].

## Zero-shot e few-shot

Dar exemplos (os *shots*) muda muito a resposta [01:44]. No *zero-shot*, a IA não tem nenhum exemplo. No *few-shot*, a pessoa dá alguns exemplos para guiar o raciocínio [02:04]. Mostrar o que se quer aumenta muito a chance de um resultado preciso e consistente, e a IA deixa de adivinhar [02:04].

## Cadeia de pensamento

Para problemas mais complexos, a técnica é a cadeia de pensamento (*chain of thought*, CoT): o modelo mostra o raciocínio passo a passo [02:27]. Em vez de pedir só a resposta final, pede-se que a IA pense em voz alta. Ao explicar o caminho, a qualidade da resposta melhora muito [02:48].

A partir dela surgiram técnicas mais avançadas [02:48]:

- A linha de pensamento (*thread of thought*), que ajuda a não se perder em informação caótica [03:09].
- A cadeia de pensamento contrastiva, que ensina com exemplos de raciocínio certo e errado [03:09].
- O RAG, geração aumentada por recuperação, que dá à IA o poder de buscar informação externa para melhorar as respostas [03:26].

## Para onde isso vai

A habilidade evolui rápido, e a indústria já cria ferramentas para ela [03:31]. Segundo o vídeo, o repositório Prompt Engineering Guide, no GitHub, já tinha passado de 65 mil estrelas, um interesse comparável ao de grandes projetos de código aberto [03:51]. Na cópia lida para este artigo, em novembro de 2026, eram 80 mil.

Criar o prompt perfeito à mão toda hora cansa: é a fadiga de prompt [04:11]. Por isso, a automação é a próxima aposta. O vídeo cita o Vertex AI Prompt Optimizer, do Google, que testa e refina prompts de forma sistemática [04:21]. A documentação atual do Google Cloud descreve três modos: um otimizador zero-shot, para um prompt em tempo real; um few-shot, que parte de exemplos de respostas que não atenderam ao esperado; e um orientado a dados, que pontua as respostas com métricas definidas pela pessoa.

Em vez de uma pessoa testar variações por horas, a máquina faz isso em minutos [04:33]. A reflexão final: conforme a IA fica mais inteligente, a habilidade humana mais importante pode deixar de ser ter a resposta e passar a ser fazer a pergunta certa [04:54].

## Perguntas frequentes

### Qual a diferença entre zero-shot e few-shot?

No zero-shot, a IA responde sem nenhum exemplo. No few-shot, a pessoa dá alguns exemplos do que espera, o que torna a resposta mais precisa e consistente [02:04].

### O que é cadeia de pensamento?

É pedir que o modelo mostre o raciocínio passo a passo antes da resposta final. Explicar o caminho melhora a qualidade da resposta [02:48].
