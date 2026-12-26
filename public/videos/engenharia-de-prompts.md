# Engenharia de Prompts

O vídeo apresenta a engenharia de prompts: a diferença entre pedido vago e instrução específica, os ingredientes de um bom prompt (tarefa, contexto, exemplos e formato), as instruções de sistema, zero-shot e few-shot, a cadeia de pensamento e suas variações, o RAG, o interesse medido no Prompt Engineering Guide e a automação com otimizadores de prompt.

Vídeo de Maurício Yokoyama Issei, publicado em 23 de outubro de 2025 (5 min 5 s).
Assistir: https://www.youtube.com/watch?v=ztGM0zFehbQ

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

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

## Fontes

- [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide): Repositório da DAIR.AI no GitHub (licença MIT), com guias, artigos, aulas e notebooks sobre engenharia de prompts, engenharia de contexto, RAG e agentes de IA. Sustenta o guia com zero-shot, few-shot, cadeia de pensamento e geração aumentada por recuperação e mostra 80 mil estrelas na cópia lida (11/2026); o vídeo, mais antigo, cita mais de 65 mil.
- [Optimize prompts | Gemini platform | Google Cloud Documentation](https://docs.cloud.google.com/gemini/platform/models/prompts/prompt-optimizer): Documentação do Google Cloud. Sustenta que o otimizador de prompts melhora de forma automática o desempenho dos prompts ao reescrever as instruções de sistema, com um otimizador zero-shot, para um prompt em tempo real, um few-shot, que refina as instruções a partir de exemplos de respostas que não atenderam ao esperado, e um orientado a dados, que roda o modelo em exemplos rotulados e pontua as respostas com métricas definidas pela pessoa.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Ferramentas de IA](https://mauricio.issei.com.br/temas/ferramentas-de-ia), [Engenharia agêntica](https://mauricio.issei.com.br/temas/engenharia-agentica)

## Sobre o vídeo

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

## Transcrição

_Transcrição automática, não revisada._

[0:00] Sabe, e se a habilidade mais importante do futuro não for ter todas as respostas, mas saber fazer as perguntas certas? É sobre isso que a gente vai falar hoje. Vamos mergulhar na arte e na ciência de conversar com a inteligência artificial, uma área que o pessoal chama de engenharia de prontes. Olha só essa frase, parece só o James Bond pedindo um drink, né? Mas na verdade essa é a analogia perfeita para uma das habilidades mais cruciais em tecnologia hoje, a tal da engenharia de pronto. Pensa bem, é diferença entre chegar e pedir um café e pedir um late de aveia com uma dose extra de expresso. Um pedido vago te dá um resultado genérico padrão. Já uma instrução super específica. Ah, essa te dá exatamente o que se quer. E é aí que tá o pulo do gato, a essência da engenharia de prontes. OK, legal. Mas como é que a gente sai de um pedido vago e chega nessa instrução super específica? O segredo é pensar no prompt, como se

[1:01] fosse uma receita, sabe? Com alguns ingredientes essenciais. Todo bom promptura. Primeiro a tarefa, que é o básico, o que se quer que a IA faça, simples e direto. Depois, para refinar a coisa, a gente pode adicionar contexto, tipo, dar uma informação de fundo para ela. E se a gente quiser ser ainda mais preciso, aí entram os exemplos para mostrar exatamente o que se espera. E por último, o formato, como a resposta deve ser entregue. E tem um jeito muito poderoso de dar esse contexto, que são as instruções de sistema. Elas são como as regras do jogo que a gente define antes mesmo da conversa começar. É como dizer para um assistente: "Olha, a partir de agora, aja como um especialista em história medieval" ou sei lá, só me responda em forma de high kai. Essas instruções basicamente criam a personalidade da Iá antes mesmo da primeira pergunta. Beleza? Vamos agora pra parte prática. Vamos ver como dar exemplos os tais shots. Pode mudar da água pro vinho a resposta da IA. E aqui

[2:03] fica claríssima a diferença entre o que chamam de zero shot, quando a IA não tem nenhum exemplo para se basear, e o f shot quando a gente dá algumas dicas para guiar o raciocínio dela. E por que isso é tão importante? Porque ao mostrar o que a gente quer, a chance de ter um resultado preciso e consistente aumenta, tipo, muito. A gente para deixar e até que adivinhar. Certo? Então, conseguir uma resposta específica é uma parte do desafio. Mas e quando o problema é mais complexo, como é que a gente ensina uma Iá a raciocinar de verdade, a usar a lógica? É exatamente para isso que existe uma técnica chamada cadeia de pensamento ou cot. A ideia dela é basicamente fazer com que o modelo mostre o processo de raciocínio dele passo a passo. E a sacada aqui é genial de tão simples. Em vez de pedir só a resposta final, a gente pede para Iá pensar em voz alta. É isso. Ao forçar o modelo a explicar o caminho que ele seguiu, o passo a passo, igual uma pessoa faria, a qualidade da resposta final, nossa, melhora demais. Mas claro,

[3:03] a cabeia de pensamento foi só o começo da história. A partir dela, um monte de outras técnicas avançadas começaram a aparecer, cada uma pensada para resolver problemas ainda mais cabeludos. Por exemplo, tem a linha de pensamento que ajuda a não se perder no meio de informação caótica. Já a cadeia de pensamento contrast. Ela ensina aí a aprender com erros, mostrando exemplos do que é um raciocínio certo e um errado. E tem também o HG, que basicamente dá a IA o poder de pesquisar informações externas em tempo real, como um pesquisador humano para garantir que as respostas estejam corretas, tá? E para onde tudo isso tá indo? O ponto principal é que essa habilidade tá evoluindo numa velocidade incrível e claro, a indústria já tá de olho nisso, criando ferramentas para deixar tudo ainda mais poderoso. E a escala disso aqui é gigante. Para você ter uma noção, um repositório no GitHub chamado Prompts Engineering Guide já passou das 65.000 1 estrelas de desenvolvedores. Isso, gente, é um nível de interesse que bate de frente com

[4:04] alguns dos maiores projetos de código aberto do mundo. É muita coisa, só que vamos combinar, ficar criando o prompt perfeito toda hora na mão cansa, né? É o que o pessoal chama de fadiga de prompt. E é justamente por isso que a automação tá virando a próxima grande aposta da área. Já existem ferramentas para isso, como Vertex AI Prompt Optimizer do Google. Elas seguem um processo bem sistemático para testar e refinar prompt de forma automática. O que isso quer dizer na prática? Que em vez de uma pessoa ficar horas testando variações, a máquina faz isso em minutos. O processo é otimizado, garantindo o melhor resultado possível e de um jeito muito mais rápido. E tudo isso leva a gente a uma reflexão final, né? Conforme a IA fica mais e mais inteligente, será que a habilidade humana mais importante não vai ser mais ter a resposta, sim dominar a arte de fazer a pergunta certa?
