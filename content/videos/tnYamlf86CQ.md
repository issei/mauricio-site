---
id: tnYamlf86CQ
slug: a-origem-do-transformer-a-revolucao-que-criou-a-ia-moderna
status: publicado
temas:
  - tecnologia-e-cultura
  - ferramentas-de-ia
resumo: "O vídeo conta a origem da arquitetura Transformer: o gargalo das redes sequenciais, a autoatenção de 2017, as leis de escala, o LLaMA-13B que supera o GPT-3, os limites da força bruta em matemática, a cadeia de pensamento e o estudo que remove até metade das camadas de um modelo com pouca perda."
fontes:
  - url: https://arxiv.org/abs/1409.0473
    titulo: "Neural Machine Translation by Jointly Learning to Align and Translate"
    sustenta: "Artigo de Bahdanau, Cho e Bengio (2014). Sustenta a hipótese de que comprimir a frase num vetor de tamanho fixo é um gargalo para o modelo codificador-decodificador."
    verificada: true
  - url: https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf
    titulo: "Attention Is All You Need"
    sustenta: "Artigo de Vaswani et al. (NeurIPS 2017). Sustenta a arquitetura baseada só em atenção, sem recorrência nem convolução, com codificador e decodificador, e a tabela em que a autoatenção liga quaisquer posições com um número constante de operações, contra O(n) da camada recorrente."
    verificada: true
  - url: https://arxiv.org/abs/2001.08361
    titulo: "Scaling Laws for Neural Language Models"
    sustenta: "Artigo de Kaplan et al. (2020). Sustenta que a perda cai como lei de potência com o tamanho do modelo, o tamanho dos dados e a computação usada no treino."
    verificada: true
  - url: https://arxiv.org/abs/2302.13971
    titulo: "LLaMA: Open and Efficient Foundation Language Models"
    sustenta: "Artigo de Touvron et al. (2023). Sustenta o treino com trilhões de tokens e que o LLaMA-13B supera o GPT-3 (175B) na maioria dos benchmarks."
    verificada: true
  - url: https://arxiv.org/abs/2103.03874
    titulo: "Measuring Mathematical Problem Solving With the MATH Dataset"
    sustenta: "Artigo de Hendrycks et al. (2021). Sustenta que, mantidas as tendências de escala, aumentar orçamento e parâmetros seria impraticável para um bom raciocínio matemático e que a escala não está resolvendo o MATH."
    verificada: true
  - url: https://arxiv.org/abs/2210.03057
    titulo: "Language Models are Multilingual Chain-of-Thought Reasoners"
    sustenta: "Artigo de Shi et al. (2022). Sustenta que, com cadeia de pensamento, os modelos raciocinam bem em vários idiomas, inclusive em idiomas com poucos recursos, como bengali e suaíli."
    verificada: true
  - url: https://arxiv.org/abs/2403.17887
    titulo: "The Unreasonable Ineffectiveness of the Deeper Layers"
    sustenta: "Artigo de Gromov et al. (2024). Sustenta a remoção de até metade das camadas, em alguns modelos, com pouca perda em benchmarks de perguntas e respostas, depois de um ajuste fino pequeno (QLoRA); a piora das tarefas de raciocínio com qualquer remoção; e as duas explicações que o resumo deixa em aberto: o pré-treino não aproveita bem as camadas profundas, ou as camadas rasas guardam o conhecimento."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: "A Origem do Transformer: A Revolução que Criou a IA Moderna"
  publicado_em: 2026-03-18
  duracao: PT7M32S
  descricao: |-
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
  miniatura: https://i.ytimg.com/vi/tnYamlf86CQ/maxresdefault.jpg
  visualizacoes: 28
  playlists: []
  legenda: automatica
  links_descricao:
    - https://arxiv.org/abs/1409.0473
    - https://arxiv.org/abs/1512.03385
    - https://arxiv.org/abs/2001.08361
    - https://arxiv.org/abs/2203.15556
    - https://arxiv.org/abs/2302.13971
    - https://arxiv.org/abs/2303.08774
    - https://arxiv.org/abs/2003.04887
    - https://arxiv.org/abs/2302.03985
    - https://arxiv.org/abs/2403.17887
    - https://arxiv.org/abs/2405.21060
    - https://arxiv.org/abs/2402.02622
    - https://arxiv.org/abs/2404.06395
    - https://arxiv.org/abs/2411.07501
    - https://arxiv.org/abs/2009.03300
    - https://arxiv.org/abs/2103.03874
    - https://arxiv.org/abs/2110.14168
    - https://arxiv.org/abs/2210.03057
    - https://arxiv.org/abs/2211.05102
    - https://arxiv.org/abs/2412.19437
    - https://arxiv.org/abs/2501.18795
    - https://arxiv.org/abs/2502.16982
    - https://arxiv.org/abs/2503.04598
    - https://arxiv.org/abs/2505.19488
    - https://arxiv.org/abs/2506.22696
    - https://arxiv.org/abs/2510.26692
    - https://arxiv.org/abs/2512.24880
    - https://arxiv.org/abs/2601.00417
    - https://arxiv.org/abs/2601.05732
    - https://arxiv.org/abs/2601.19895
    - https://arxiv.org/abs/2601.21582
    - https://arxiv.org/abs/2602.08064
    - https://arxiv.org/abs/2602.09009
    - https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf
    - https://proceedings.mlr.press/v119/katharopoulos20a.html
    - https://proceedings.mlr.press/v139/schlag21a.html
    - https://aclanthology.org/N18-1202/
    - https://aclanthology.org/2019.iwslt-1.17/
    - https://aclanthology.org/2024.findings-acl.671/
    - https://aclanthology.org/2025.acl-long.1375/
    - https://zhuanlan.zhihu.com/p/2010852389670908320
    - https://doi.org/10.48550/arXiv.2405.21060
    - https://doi.org/10.1162/neco.1991.3.1.79
  coletado_em: 2026-11-07T22:16:07Z
---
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
