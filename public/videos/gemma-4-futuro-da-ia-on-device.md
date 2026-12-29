# Gemma 4  Futuro da IA On Device

O vídeo analisa o Gemma 4, do Google, com o olhar de quem projeta sistemas: por que é difícil rodar IA no celular, o que muda com a chamada de funções e quais ferramentas ajudam a testar em aparelhos reais.

Vídeo de Maurício Yokoyama Issei, publicado em 6 de abril de 2026 (6 min 22 s).
Assistir: https://www.youtube.com/watch?v=VMLQy8l9VUc

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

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

## Fontes

- [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4): Ficha técnica do Google. Sustenta os resultados no AIME 2026 (31B: 89,2%; 26B: 88,3%; E4B: 42,5%; E2B: 37,5%; Gemma 3 27B, sem modo de raciocínio: 20,8%), os 3,8 bilhões de parâmetros ativos do modelo 26B e a indicação de E2B e E4B para celulares.
- [FunctionGemma: Bringing bespoke function calling to the edge](https://blog.google/innovation-and-ai/technology/developers-tools/functiongemma/): Anúncio do Google. Sustenta que o FunctionGemma é uma versão do Gemma 3 270M ajustada para chamada de funções e que um ajuste adicional elevou a precisão do FunctionGemma na avaliação Mobile Actions de 58% para 85%.
- [Gemma 4: Byte for byte, the most capable open models](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/): Anúncio do Google. Sustenta que os modelos E2B e E4B rodam sem conexão em aparelhos como celulares.
- [Bring state-of-the-art agentic skills to the edge with Gemma 4](https://developers.googleblog.com/en/bring-state-of-the-art-agentic-skills-to-the-edge-with-gemma-4/): Blog do Google para desenvolvedores. Sustenta que o LiteRT-LM oferece decodificação restrita e roda o Gemma 4 E2B com menos de 1,5 GB de memória em alguns aparelhos.
- [Developer Device Platform Overview](https://docs.cloud.google.com/developer-device-platform/overview): Documentação do Google Cloud, para onde leva o antigo endereço do AI Edge Portal, consultado em dezembro de 2026. Sustenta que a plataforma está em prévia e executa testes em aparelhos remotos.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Ferramentas de IA](https://mauricio.issei.com.br/temas/ferramentas-de-ia)

## Sobre o vídeo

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

## Transcrição

_Transcrição automática, não revisada._

[0:00] Olá, hoje o nosso papo é sobre os novos modelos Gemma 4 do Google, mas com um olhar diferente, o de um arquiteto de sistemas. A gente vai deixar o hype de lado e focar em como essa tecnologia, na prática, resolve problemas reais e abre novas portas, tudo rodando direto no seu aparelho. Beleza, então qual vai ser o nosso caminho? A gente começa entendendo os desafios de ter IA na ponta, aí vemos como o Gemma 4 vira esse jogo, principalmente com sua capacidade de agir. Depois vamos ver isso na prática e fechar com o mais importante, como implementar tudo isso em larga escala sem dor de cabeça. Para começar, vamos botar as cartas na mesa e falar de um problema que todo arquiteto de software conhece muito bem. Por que por tanto tempo foi tão complicado ter uma IA realmente poderosa rodando localmente, sabe, direto no dispositivo? Pois é, essa é a pergunta chave, porque não é só uma questão de escrever código, é sobre lidar com as limitações do mundo real, as limitações físicas e de

[1:01] experiência de uso que um celular ou um tablet impõe. É um verdadeiro quebra-cabeça de engenharia. E o centro desse quebra-cabeça tá aqui, latência, privacidade, precisar de internet o tempo todo, o custo de manter servidores e, claro, a bateria. Esses pontos sempre forçaram uma escolha muito difícil, para quem projetava o sistema ou se sacrificava a inteligência do app ou se entregava uma experiência ruim para o usuário. Parecia que não dava para ter os dois. É, parecia, mas é exatamente aqui que o jogo começa a virar. Com a chegada do Gemma 4, uma família de modelos que foi pensada do zero para resolver justamente esses problemas. Agora, olha só esses números. Foquem na coluna da mudança. Não estamos falando de uma melhoriazinha aqui e ali, não. Em tarefas de raciocínio e matemática de alto nível, o desempenho simplesmente mais do que dobrou. Isso não é uma evolução, é um salto geracional. E esse número aqui é um ótimo exemplo, Um ganho de mais de 68 pontos num benchmark de matemática de competição.

[2:02] Isso mostra que não é só força bruta. É uma mudança fundamental na capacidade do modelo de raciocinar, graças a um novo modo de pensamento que ele tem. E para quem é arquiteto, aqui está o pulo do gato. A nova arquitetura, chamada Mixture of Experts ou MoE, significa que a gente tem uma qualidade de ponta usando uma fração minúscula do poder computacional. Oito vezes menos para ser exato. Na prática, mais velocidade e menos bateria gasta. É a eficiência que a gente sempre buscou. Mas esse ganho de performance toda não serve só para gerar texto mais rápido. A verdadeira mágica é que ele destrava a capacidade da IA de interagir com o aparelho, com os aplicativos. Em outras palavras, a IA passa a agir. E essa capacidade tem um nome: Function Calling. De forma bem simples, é o que transforma o modelo de uma enciclopédia passiva em um agente ativo. A IA deixa de ser só um sabe de tudo para virar um faz tudo, executando tarefas de verdade no sistema. E o fluxo disso é super elegante. Funciona quase

[3:03] como uma conversa em três passos. Primeiro, o modelo entende o que precisa ser feito e propõe uma ação. Segundo, o aplicativo pega essa proposta e executa no mundo real. E terceiro, o modelo usa o resultado para fechar a conversa. É uma colaboração perfeita. Chega de teoria, né? Como é que isso se parece na vida real? Vamos dar uma olhada em algumas demonstrações que mostram o poder disso em ação. A demo Mobile Actions é o exemplo perfeito. Um comando simples como "ligue a lanterna" é entendido na hora por um modelo pequeno, o Function Gemma, que vai lá e executa a ação no sistema. E o detalhe mais importante: tudo offline, sem precisar de internet. E a velocidade disso é absurda. Mais de 1.900 tokens por segundo. O que isso quer dizer? Quer dizer que a resposta é praticamente instantânea. A gente nem percebe o processamento. Ninguém gosta de um assistente que fica pensando, né? E a coisa vai além de controlar o celular. Com as Agent Skills, os desenvolvedores podem, basicamente, dar novas ferramentas pro

[4:03] modelo. É como dar superpoderes sob demanda pra IA, permitindo que ela consulte fontes externas ou crie coisas novas na hora, como um gráfico ou uma música. Certo, tudo isso é fantástico, mas agora vem a parte que tira o sono de qualquer arquiteto de sistemas. Como a gente pega essa maravilha e garante que ela vai funcionar bem em centenas, talvez milhares de aparelhos diferentes, cada um com seu hardware? A resposta tá no ferramental disponível. A base de tudo é o Light LRT LM, um motor de inferência open source feito sob medida pra isso. Pra um arquiteto, os pontos chave aqui são o baixo uso de memória e, principalmente, a decodificação restrita. Isso garante que a IA sempre vai dar respostas estruturadas, previsíveis, sem surpresas que possam quebrar o aplicativo. E isso nos leva à pergunta de um milhão de dólares no mundo mobile. Como garantir que a experiência vai ser boa em todo lugar? Testar um por um manualmente? Impossível. A solução pra esse problema é o AI Edge Portal. Pense nisso como ter acesso a um

[5:04] laboratório gigantesco na nuvem, com mais de 100 modelos de celulares de verdade, prontos pra gente testar e medir o desempenho do nosso modelo antes de lançar. E o resultado que sai de lá são dados. Dados concretos como esses de um benchmark. Com isso, o arquiteto consegue ver, sem nenhum achismo, se pra aquele celular específico é melhor rodar o modelo na CPU, na GPU ou no chip de IA ANPU. A decisão passa a ser baseada em fatos. Então, pra gente amarrar as ideias, o Gemini 4 não é só um modelo melhor. Ele é um ecossistema. De um lado, um salto de performance gigantesco, com uma arquitetura super eficiente. Do outro, a capacidade de realmente agir no dispositivo e para fechar as ferramentas que dão a confiança que um arquiteto precisa para implementar isso em escala. Essa mudança de uma IA que vive na nuvem para uma IA que mora no nosso bolso é transformadora. Ela abre um leque de aplicações que antes eram impensáveis e isso nos deixa com a pergunta final que

[6:06] é a mais empolgante de todas. O que será possível construir quando a IA for de fato instantânea, privada e sempre disponível? O futuro da interação está sendo desenhado neste exato momento.
