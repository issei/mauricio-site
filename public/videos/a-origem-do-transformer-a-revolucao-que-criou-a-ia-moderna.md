# A Origem do Transformer: A Revolução que Criou a IA Moderna

O vídeo conta a origem da arquitetura Transformer: o gargalo das redes sequenciais, a autoatenção de 2017, as leis de escala, o LLaMA-13B que supera o GPT-3, os limites da força bruta em matemática, a cadeia de pensamento e o estudo que remove até metade das camadas de um modelo com pouca perda.

Vídeo de Maurício Yokoyama Issei, publicado em 18 de março de 2026 (7 min 32 s).
Assistir: https://www.youtube.com/watch?v=tnYamlf86CQ

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## Uma ideia que mudou tudo

Modelos como o ChatGPT não surgiram do nada: são resultado de uma mudança de arquitetura, o Transformer, e o vídeo conta a origem dessa ideia [00:00].

O problema dos modelos antigos era entender o contexto de uma frase inteira, sobretudo uma frase longa, sem se perder no caminho [00:21].

O roteiro passa pelo gargalo sequencial, pela solução do Transformer, pelo poder da escala, pelos limites e habilidades que surgiram, pela busca por modelos mais eficientes e por um mistério recente [00:21].

## O gargalo sequencial

Segundo o vídeo, antes de 2017 a IA de linguagem processava o texto palavra por palavra [01:02]. Como uma pessoa que lê um parágrafo longo e esquece o começo, o modelo perdia os detalhes iniciais [01:04].

Um artigo de 2014, de Bahdanau, Cho e Bengio, levantou a hipótese que descreve o problema: usar um vetor de tamanho fixo para guardar toda a frase é um gargalo [01:21].

## A revolução do Transformer

Em 2017, o artigo "Attention Is All You Need" propôs uma arquitetura que abandonou o processamento sequencial [01:26]. Segundo o artigo, o modelo se baseia só em mecanismos de atenção, sem recorrência e sem convolução [01:47].

O diagrama do artigo tem duas partes: o codificador, que lê e entende a entrada, e o decodificador, que gera a saída [02:08].

O centro do Transformer é a autoatenção. O modelo olha para todas as palavras da frase ao mesmo tempo e aprende quais são mais importantes umas para as outras [02:08]. A atenção multicabeça analisa essas relações de vários ângulos de uma só vez [02:30].

A diferença está no caminho do sinal. Num modelo recorrente, ligar a primeira e a última palavra exige n passos; com a autoatenção, o número de passos é constante [02:50]. Isso resolve o problema de memória e permite paralelizar o treino, que fica mais rápido e aceita modelos maiores [02:50].

## O poder da escala

Com a nova arquitetura, a pergunta mudou: o que acontece se o modelo ficar gigante [03:12]? Em 2020, um estudo de Kaplan e colegas mostrou que o desempenho melhora de forma previsível quando crescem o tamanho do modelo, os dados e a computação [03:12]. A perda cai como uma lei de potência [03:33].

Os números são grandes. Segundo o artigo do LLaMA, os modelos foram treinados com trilhões de tokens [03:33].

Mas tamanho não é tudo. O LLaMA-13B superou o GPT-3, de 175 bilhões de parâmetros, na maioria dos benchmarks [03:55]. Para o vídeo, isso mostra que a qualidade dos dados e um treino mais longo podem pesar mais do que o número de parâmetros [04:16].

## Limites e habilidades

A era da escala revelou falhas e sucessos inesperados [04:16].

O primeiro lado: em 2021, o estudo do conjunto MATH concluiu que, se as tendências de escala continuassem, aumentar orçamento e parâmetros seria impraticável para um bom raciocínio matemático [04:37].

O outro lado: com a cadeia de pensamento, que faz o modelo raciocinar passo a passo, surgiram habilidades de raciocínio fortes [04:59]. Um estudo de 2022 mostrou que isso vale também em idiomas com poucos recursos, como bengali e suaíli [04:59].

## Da escala para a eficiência

O foco da pesquisa passou da escala pura para a eficiência da arquitetura [05:19]. Segundo o vídeo, os pesquisadores refinam o projeto de 2017 para ter mais desempenho com menos parâmetros, com memória e atenção mais eficientes [05:41].

## O mistério das camadas profundas

Um artigo de 2024, "The Unreasonable Ineffectiveness of the Deeper Layers", investigou como o conhecimento se distribui dentro do modelo [06:02].

O experimento: remover um bloco de camadas, em alguns modelos até metade delas, e fazer um ajuste fino pequeno para reparar as conexões. O desempenho em perguntas e respostas quase não mudou [06:23].

Para o vídeo, o conhecimento factual pode estar concentrado nas camadas iniciais, e as camadas profundas podem fazer algo em grande parte dispensável [06:44]. O artigo traz uma ressalva que o vídeo não cita: nas tarefas de raciocínio, qualquer remoção de camadas piora o resultado. No resumo, os autores deixam duas explicações em aberto: o pré-treino não aproveita bem as camadas profundas, ou as camadas rasas guardam o conhecimento.

Uma solução para um gargalo técnico virou algo cujo funcionamento interno ainda começa a ser entendido [07:04]. Se boa parte do modelo sai sem apagar o conhecimento, a compreensão de como esses modelos guardam informação pode estar errada [07:04].

## Perguntas frequentes

### Qual problema o Transformer resolveu?

O gargalo sequencial. Os modelos antigos liam palavra por palavra e guardavam a frase num vetor de tamanho fixo. A autoatenção liga quaisquer duas palavras em um número constante de passos e permite treinar em paralelo [02:50].

### O que dizem as leis de escala?

Que o desempenho de um modelo de linguagem melhora de forma previsível quando crescem o modelo, os dados e a computação de treino [03:12].

## Fontes

- [Neural Machine Translation by Jointly Learning to Align and Translate](https://arxiv.org/abs/1409.0473): Artigo de Bahdanau, Cho e Bengio (2014). Sustenta a hipótese de que comprimir a frase num vetor de tamanho fixo é um gargalo para o modelo codificador-decodificador.
- [Attention Is All You Need](https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf): Artigo de Vaswani et al. (NeurIPS 2017). Sustenta a arquitetura baseada só em atenção, sem recorrência nem convolução, com codificador e decodificador, e a tabela em que a autoatenção liga quaisquer posições com um número constante de operações, contra O(n) da camada recorrente.
- [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361): Artigo de Kaplan et al. (2020). Sustenta que a perda cai como lei de potência com o tamanho do modelo, o tamanho dos dados e a computação usada no treino.
- [LLaMA: Open and Efficient Foundation Language Models](https://arxiv.org/abs/2302.13971): Artigo de Touvron et al. (2023). Sustenta o treino com trilhões de tokens e que o LLaMA-13B supera o GPT-3 (175B) na maioria dos benchmarks.
- [Measuring Mathematical Problem Solving With the MATH Dataset](https://arxiv.org/abs/2103.03874): Artigo de Hendrycks et al. (2021). Sustenta que, mantidas as tendências de escala, aumentar orçamento e parâmetros seria impraticável para um bom raciocínio matemático e que a escala não está resolvendo o MATH.
- [Language Models are Multilingual Chain-of-Thought Reasoners](https://arxiv.org/abs/2210.03057): Artigo de Shi et al. (2022). Sustenta que, com cadeia de pensamento, os modelos raciocinam bem em vários idiomas, inclusive em idiomas com poucos recursos, como bengali e suaíli.
- [The Unreasonable Ineffectiveness of the Deeper Layers](https://arxiv.org/abs/2403.17887): Artigo de Gromov et al. (2024). Sustenta a remoção de até metade das camadas, em alguns modelos, com pouca perda em benchmarks de perguntas e respostas, depois de um ajuste fino pequeno (QLoRA); a piora das tarefas de raciocínio com qualquer remoção; e as duas explicações que o resumo deixa em aberto: o pré-treino não aproveita bem as camadas profundas, ou as camadas rasas guardam o conhecimento.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Tecnologia e cultura](https://mauricio.issei.com.br/temas/tecnologia-e-cultura), [Ferramentas de IA](https://mauricio.issei.com.br/temas/ferramentas-de-ia)

## Sobre o vídeo

Entenda de uma vez por todas a base da Inteligência Artificial Generativa. Da publicação do paper "Attention is All You Need" até os modelos de trilhões de parâmetros.
​Capítulos do Vídeo:
0:00 Introdução: A Origem do Transformer
1:00 O Gargalo Sequencial (O problema das RNNs)
1:34 A Nova Arquitetura: Atenção é tudo!
3:10 O Poder da Escala e a Lei de Potência
4:28 Limites, Sucessos e Falhas da IA
5:00 Conclusão: Inteligente ou apenas maior?

https://arxiv.org/abs/1409.0473 

https://arxiv.org/abs/1512.03385 

https://arxiv.org/abs/2001.08361 

https://arxiv.org/abs/2203.15556 

https://arxiv.org/abs/2302.13971 

https://arxiv.org/abs/2303.08774 

https://arxiv.org/abs/2003.04887 

https://arxiv.org/abs/2302.03985 

https://arxiv.org/abs/2403.17887 

https://arxiv.org/abs/2405.21060 

https://arxiv.org/abs/2402.02622 

https://arxiv.org/abs/2404.06395 

https://arxiv.org/abs/2411.07501 

https://arxiv.org/abs/2009.03300 

https://arxiv.org/abs/2103.03874 

https://arxiv.org/abs/2110.14168 

https://arxiv.org/abs/2210.03057 

https://arxiv.org/abs/2211.05102 

https://arxiv.org/abs/2412.19437 

https://arxiv.org/abs/2501.18795 

https://arxiv.org/abs/2502.16982 

https://arxiv.org/abs/2503.04598 

https://arxiv.org/abs/2505.19488 

https://arxiv.org/abs/2506.22696 

https://arxiv.org/abs/2510.26692 

https://arxiv.org/abs/2512.24880 

https://arxiv.org/abs/2601.00417 

https://arxiv.org/abs/2601.05732 

https://arxiv.org/abs/2601.19895 

https://arxiv.org/abs/2601.21582 

https://arxiv.org/abs/2602.08064 

https://arxiv.org/abs/2602.09009 

https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf 

https://proceedings.mlr.press/v119/katharopoulos20a.html 

https://proceedings.mlr.press/v139/schlag21a.html 

https://aclanthology.org/N18-1202/ 

https://aclanthology.org/2019.iwslt-1.17/ 

https://aclanthology.org/2024.findings-acl.671/ 

https://aclanthology.org/2025.acl-long.1375/ 

https://zhuanlan.zhihu.com/p/2010852389670908320 

https://doi.org/10.48550/arXiv.2405.21060 

https://doi.org/10.1162/neco.1991.3.1.79

## Transcrição

_Transcrição automática, não revisada._

[0:00] Sabe esses modelos de EA que estão mudando o nosso mundo, tipo o chat GPT? Bom, eles não surgiram do nada, né? Eles são resultado de uma revolução na arquitetura, uma ideia que mudou absolutamente tudo. Hoje a gente vai contar a história de origem dessa ideia, arquitetura Transformer. Pra gente entender essa revolução toda, primeiro a gente precisa entender qual era o problema. A grande questão que segurava os modelos antigos de A era essa. Como é que eles poderiam entender o contexto de uma frase inteira, principalmente uma frase longa, sem se perder no meio do caminho? A nossa jornada hoje começa com o gargalo sequencial, que era o problema que travava ia. Depois a gente vai ver a revolução transformer, a solução genial para quebrar esse gargalo. Daí vamos explorar o poder da escala e os limites e habilidades que nasceram dessa nova era. Vamos ver como o foco mudou para modelos. mais inteligentes, não maiores. E por fim, vamos mergulhar num mistério bem recente, o fantasma na máquina. Vamos lá. Tudo começa com uma limitação.

[1:02] Antes de 2017, o jeito que a I de linguagem processava texto criava um problema fundamental, um verdadeiro gargalo mesmo. Pensa assim, se uma pessoa lêu uma frase palavra por palavra, quando chega no final de um parágrafo enorme, pode ser que já tenha esquecido os detalhes do começo. Pois é, os modelos de a tinham exatamente o mesmo problema. Um artigo de 2014 identificou isso perfeitamente, dizendo que comprimir toda a informação de uma frase num vetor de comprimento fixo é um gargalo. O modelo simplesmente perdi o contexto. E então, em 2017, veio a virada de chave, um projeto de arquitetura totalmente novo que abandonou de vez essa abordagem sequencial. A audácia dessa proposta é o que a torna tão incrível. Essa citação do artigo original é praticamente uma declaração de guerra contra o jeito antigo de fazer as coisas. Eles não estavam só melhorando uma técnica, eles estavam jogando tudo fora e começando do zero com uma única ideia central, a atenção. E aqui está. Este é o diagrama do artigo que mudou tudo. Pode parecer

[2:04] complexo, cheio de caixinhas, mas a ideia central é de uma simplicidade genial. À esquerda tem o encoder, que lê e entende a entrada, e à direita o decoder, que gera a saída. A mágica de verdade, no entanto, tá no que acontece dentro deles. O coração do Transformer é a autoatenção. Em vez de ler palavra por palavra, o modelo olha para todas as palavras da frase ao mesmo tempo. Ele aprende a criar conexões entre elas, decidindo quais são mais importantes umas para as outras. E a atenção multicabeça é como dar ao modelo vários pares de olhos para que ele possa analisar essas relações de diferentes ângulos, tudo de uma vez. O gargalo sequencial tinha sido quebrado. Então o pulo do gato é este. Essa tabela mostra porque a alta tensão foi um divisor de águas. Para um modelo antigo conectar a primeira e a última palavra de uma frase, o sinal tinha que passar por n passos. Com alta atenção, esse número de passos é constante, apenas um. Isso não só resolve o problema de memória, como também torna o processo massivamente

[3:05] paralelizável, o que permite treinar modelos muito maiores e muito mais rápido. Com essa nova arquitetura super poderosa em mãos, a comunidade de pesquisa entrou numa nova fase. A pergunta mudou de como a gente pode construir um modelo melhor para o que acontece se a gente simplesmente deixar este modelo gigante? Em 2020, os pesquisadores descobriram algo surpreendente. As leis de escala. Basicamente eles viram que se aumentassem o tamanho do modelo, a quantidade de dados e o poder de computação, o desempenho melhorava de forma previsível. Era quase como uma lei da física paraa inteligência artificial, mas era simplesmente melhor. E quando a gente fala em escala, estamos falando de números astronômicos. Modelos como o lama, por exemplo, foram treinados com mais de um trilhão de tokens, que são pedacinhos de palavras. A quantidade de informação processada é algo que a gente mal consegue imaginar. Mas aí uma coisa curiosa aconteceu. Os pesquisadores descobriram que não era só sobre tamanho bruto. Este slide mostra

[4:07] isso de forma brilhante. O modelo lama com apenas 13 bilhões de parâmetros superou o GPT3 de 175 bilhões de parâmetros em muitas tarefas. Isso provou que a qualidade dos dados e um treinamento mais longo e eficiente podiam ser mais importantes do que só o número de parâmetros. Essa era da escala acabou revelando tanto as falhas quanto os sucessos inesperados da arquitetura Transformer. A gente descobriu onde ela tropeçava e onde ela mostrava habilidades que ninguém esperava. E aqui está o primeiro lado da moeda. Em 2021, um estudo sobre resolução de problemas de matemática descobriu que a força bruta não estava funcionando. Simplesmente deixar os modelos maiores não os tornavam muito melhores em raciocínio complexo. Havia um limite pro que a escala pura conseguia fazer. E este é o outro lado. Ao ensinar os modelos a pensar passo a passo, uma técnica chamada cadeia de pensamento, eles de repente desenvolveram habilidades de raciocínio

[5:09] impressionantes. E o mais surpreendente é que essa habilidade se estendeu a idiomas com poucos recursos nos quais o modelo mal tinha sido treinado, o que sugere que ele estava aprendendo algo muito mais fundamental do que apenas padrões de linguagem. Essas descobertas levaram a uma nova mudança. O foco da pesquisa de ponta agora está se movendo da escala pura para a elegância e eficiência da arquitetura. A pergunta passou a ser: Como podemos refinar o projeto original? O que vemos aqui é uma enchurrada de inovações recentes. Não precisamos entrar em todos os detalhes, mas a ideia principal é clara. Os pesquisadores estão refinando o projeto original de 2017. Estão encontrando maneiras de obter mais desempenho com menos parâmetros. tornando peças centrais, como memória e atenção, muito mais eficientes. E isso nos leva à fronteira do nosso conhecimento. Há uma descoberta recente, que é tão profunda quanto misteriosa e que nos faz questionar o que realmente entendemos sobre essas redes. Este título provocativo de um artigo de 2024 já

[6:10] prepara o terreno perfeitamente. Pesquisadores decidiram investigar como o conhecimento é distribuído dentro de um modelo Transformer. E o que eles encontraram foi desconcertante. O experimento foi simples, mas poderoso. Pegaram um modelo de linguagem totalmente treinado, removeram um bloco enorme de camadas bem do meio, em alguns casos até metade da rede inteira, e depois fizeram só um pequeno ajuste fino para curar as conexões que foram quebradas. O resultado, o desempenho do modelo em tarefas de conhecimento quase não mudou. A implicação disso é chocante. Por anos, a gente assumiu que o conhecimento se distribuía por toda a profundidade da rede, mas este experimento sugere que a maior parte do conhecimento factual de um modelo talvez esteja concentrada nas camadas iniciais. As camadas mais profundas podem estar fazendo algo completamente diferente, algo que, pelo visto, é em grande parte dispensável. Isso nos deixa com esta pergunta final que é bem profunda. A arquitetura que começou como uma solução elegante para um gargalo técnico evoluiu

[7:11] para algo cujos mecanismos internos a gente ainda está só começando a desvendar. Se uma parte enorme do modelo pode ser removida sem apagar o seu conhecimento, a nossa compreensão de como essas mentes digitais guardam informação pode estar errada. E isso abre um capítulo totalmente novo na história de origem do Transformer.
