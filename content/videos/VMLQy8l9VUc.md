---
id: VMLQy8l9VUc
slug: gemma-4-futuro-da-ia-on-device
status: publicado
temas:
  - ferramentas-de-ia
resumo: "O vídeo analisa o Gemma 4, do Google, com o olhar de quem projeta sistemas: por que é difícil rodar IA no celular, o que muda com a chamada de funções e quais ferramentas ajudam a testar em aparelhos reais."
fontes:
  - url: https://ai.google.dev/gemma/docs/core/model_card_4
    titulo: "Gemma 4 model card"
    sustenta: "Ficha técnica do Google. Sustenta os resultados no AIME 2026 (31B: 89,2%; 26B: 88,3%; E4B: 42,5%; E2B: 37,5%; Gemma 3 27B, sem modo de raciocínio: 20,8%), os 3,8 bilhões de parâmetros ativos do modelo 26B e a indicação de E2B e E4B para celulares."
    verificada: true
  - url: https://blog.google/innovation-and-ai/technology/developers-tools/functiongemma/
    titulo: "FunctionGemma: Bringing bespoke function calling to the edge"
    sustenta: "Anúncio do Google. Sustenta que o FunctionGemma é uma versão do Gemma 3 270M ajustada para chamada de funções e que um ajuste adicional elevou a precisão do FunctionGemma na avaliação Mobile Actions de 58% para 85%."
    verificada: true
  - url: https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/
    titulo: "Gemma 4: Byte for byte, the most capable open models"
    sustenta: "Anúncio do Google. Sustenta que os modelos E2B e E4B rodam sem conexão em aparelhos como celulares."
    verificada: true
  - url: https://developers.googleblog.com/en/bring-state-of-the-art-agentic-skills-to-the-edge-with-gemma-4/
    titulo: "Bring state-of-the-art agentic skills to the edge with Gemma 4"
    sustenta: "Blog do Google para desenvolvedores. Sustenta que o LiteRT-LM oferece decodificação restrita e roda o Gemma 4 E2B com menos de 1,5 GB de memória em alguns aparelhos."
    verificada: true
  - url: https://docs.cloud.google.com/developer-device-platform/overview
    titulo: "Developer Device Platform Overview"
    sustenta: "Documentação do Google Cloud, para onde leva o antigo endereço do AI Edge Portal, consultado em dezembro de 2026. Sustenta que a plataforma está em prévia e executa testes em aparelhos remotos."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-28
youtube:
  titulo: Gemma 4  Futuro da IA On Device
  publicado_em: 2026-04-06
  duracao: PT6M22S
  descricao: |-
    Descubra como o Gemma 4 está redefinindo o futuro da Inteligência Artificial rodando diretamente no seu celular! 🚀📱

    Neste vídeo, deixamos o "hype" de lado e mergulhamos fundo nos novos modelos Gemma 4 do Google com a visão de um arquiteto de sistemas. Explicamos na prática como essa tecnologia supera os maiores desafios da IA na ponta (on-device), como latência, privacidade, custos de servidor e consumo de bateria.

    Se você é desenvolvedor, arquiteto de software ou entusiasta de tecnologia, entenda como transformar modelos de linguagem em verdadeiros agentes de ação no mundo real.

    📌 O que você vai aprender neste vídeo:
    O Quebra-Cabeça da IA On-Device: Por que é tão difícil rodar uma IA poderosa localmente sem drenar a bateria ou comprometer a experiência do usuário.

    A Virada de Jogo do Gemma 4: O salto geracional em raciocínio e matemática (+68,4 pontos de melhoria) graças à arquitetura MoE (Mixture of Experts), que entrega 97% da qualidade de um modelo denso usando 8 vezes menos computação.

    Do Chat para a Ação: Como o Function Calling transforma a IA de uma enciclopédia passiva para um agente ativo, capaz de interagir com aplicativos e executar tarefas.

    Demos Impressionantes: Veja o modelo rodando offline e atingindo a velocidade absurda de 1916 tokens por segundo.

    Ferramentas para Arquitetos: Conheça a stack baseada no LiteRT LM para decodificação restrita e baixo uso de memória.

    AI Edge Portal: Como testar o desempenho da sua IA em centenas de celulares reais usando um laboratório gigantesco na nuvem.

    #Gemma4 #IAOnDevice #InteligenciaArtificial #MachineLearning #GoogleAI #DesenvolvimentoDeSoftware #Tech #ArquiteturaDeSistemas
  miniatura: https://i.ytimg.com/vi/VMLQy8l9VUc/maxresdefault.jpg
  visualizacoes: 8
  playlists: []
  legenda: automatica
  links_descricao: []
  coletado_em: 2026-11-07T22:16:07Z
---

## Por que é difícil rodar IA no aparelho

O vídeo lista os limites de quem projeta IA para o celular: latência, privacidade, dependência de internet, custo de servidores e bateria [01:04]. Segundo o vídeo, esses pontos forçavam uma escolha: sacrificar a inteligência do aplicativo ou entregar uma experiência ruim [01:14].

## O que muda com o Gemma 4

O vídeo apresenta o Gemma 4 como uma família de modelos pensada para esses problemas [01:29]. Ele destaca um ganho de mais de 68 pontos num teste de matemática de competição [01:55]. A [ficha técnica do Google](https://ai.google.dev/gemma/docs/core/model_card_4) registra, no AIME 2026, 89,2% para o Gemma 4 31B e 20,8% para o Gemma 3 27B, este medido sem modo de raciocínio.

Esse ganho não é o do modelo que roda no celular, e o vídeo não faz a distinção [01:55]. Na mesma ficha, os modelos indicados para celulares, o E4B e o E2B, têm 42,5% e 37,5% nesse teste.

O vídeo atribui a eficiência à arquitetura Mixture of Experts, que usaria oito vezes menos poder computacional, com mais velocidade e menos gasto de bateria [02:11]. Na ficha técnica, essa arquitetura é a do modelo 26B, que ativa 3,8 bilhões de parâmetros por vez. A ficha indica esse modelo para placas de vídeo de consumo e estações de trabalho, e não para celulares.

## Da resposta à ação

Para o vídeo, o ganho mais importante é a IA poder agir no aparelho, por meio da chamada de funções (*function calling*) [02:28]. O fluxo tem três passos [03:00]:

1. O modelo entende o pedido e propõe uma ação [03:05].
2. O aplicativo executa a ação [03:07].
3. O modelo usa o resultado para concluir a conversa [03:12].

## As demonstrações

Na demonstração Mobile Actions, o comando "ligue a lanterna" é entendido por um modelo pequeno, o FunctionGemma, e executado sem internet [03:23]. O FunctionGemma não é um Gemma 4: o [anúncio do Google](https://blog.google/innovation-and-ai/technology/developers-tools/functiongemma/) o descreve como uma versão do Gemma 3 270M ajustada para chamada de funções. Segundo o mesmo anúncio, o FunctionGemma pronto acerta 58% na avaliação Mobile Actions; com um ajuste adicional para essa tarefa, passa a 85%.

O vídeo fala em mais de 1.900 tokens por segundo [03:44]. Ele não diz em qual aparelho a medida foi feita nem se ela se refere à leitura do pedido ou à geração da resposta.

As Agent Skills, segundo o vídeo, dão novas ferramentas ao modelo, como consultar fontes externas ou criar um gráfico ou uma música [03:57].

## Ferramentas para levar a muitos aparelhos

O vídeo aponta o LiteRT-LM, motor de inferência de código aberto, como a base [04:26]. Os pontos que ele destaca são o baixo uso de memória e a decodificação restrita, que mantém as respostas estruturadas [04:34]. O [blog do Google](https://developers.googleblog.com/en/bring-state-of-the-art-agentic-skills-to-the-edge-with-gemma-4/) informa que o Gemma 4 E2B roda com menos de 1,5 GB de memória em alguns aparelhos.

Para testar, o vídeo indica o AI Edge Portal, descrito como um laboratório na nuvem com mais de 100 modelos de celulares [04:59]. Com os dados, dá para decidir se um aparelho roda melhor o modelo na CPU, na GPU ou na NPU, o chip de IA [05:18]. Em dezembro de 2026, o endereço da documentação do portal leva ao [Developer Device Platform](https://docs.cloud.google.com/developer-device-platform/overview), que está em prévia. Confira o que ele oferece hoje antes de planejar os testes.

## Perguntas frequentes

### O Gemma 4 funciona sem internet?

Sim, nos modelos menores: o [anúncio do Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/) diz que o E2B e o E4B rodam sem conexão em celulares. A demonstração sem internet do vídeo usa outro modelo, o FunctionGemma [03:35].

### O que é chamada de funções?

É o recurso em que o modelo propõe uma ação e o aplicativo a executa. O vídeo resume como a passagem de uma enciclopédia passiva para um agente ativo [02:45].

### Como saber se o modelo roda bem num aparelho?

O vídeo recomenda medir em aparelhos reais e decidir com base nos dados, e não em suposição [05:15].
