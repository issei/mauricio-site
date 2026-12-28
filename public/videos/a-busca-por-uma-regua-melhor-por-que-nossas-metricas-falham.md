# A busca por uma régua melhor: por que nossas métricas falham?

O vídeo critica os story points porque misturam tamanho, esforço, risco e experiência numa medida só. A proposta é separar o tamanho do esforço, com uma unidade chamada ponto de complexidade, e o vídeo relata um projeto em que as horas gastas por ponto caíram de 10,34 para 3,59.

Vídeo de Maurício Yokoyama Issei, publicado em 23 de janeiro de 2026 (5 min 33 s).
Assistir: https://www.youtube.com/watch?v=rRvUMog9GJI

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O problema da régua de borracha

O vídeo trata de como medir software de forma clara e objetiva [00:04]. Para ele, os métodos usados há anos muitas vezes geram mais discussão do que clareza [00:17].

A crítica principal é aos *story points*, ou pontos de história [00:27]. Segundo o vídeo, eles juntam numa medida só [00:34]:

- o tamanho real de uma funcionalidade [00:40];
- o esforço que a equipe acha que vai gastar [00:41];
- o risco envolvido [00:43];
- a experiência de quem vai fazer o trabalho [00:45].

O resultado é uma medida instável. O vídeo a compara a construir uma parede reta com uma régua de borracha, que estica e encolhe a cada medição [00:47].

Quando a métrica parece arbitrária, a confiança vai embora. Fica difícil gerenciar o escopo, e surge atrito entre a área de negócio e o time de desenvolvimento [01:02].

## Tamanho não é esforço

Para explicar a solução, o vídeo usa a construção de uma casa [01:17].

- **Requisitos funcionais:** são a planta, ou seja, o que vai ser construído. O exemplo é uma casa de 344 m², com três quartos e dois banheiros. Esse tamanho é fixo [01:25].
- **Requisitos não funcionais:** são o onde e o como, representados pelo terreno [01:41].

Construir a mesma casa num terreno plano é uma coisa. Na beira de um penhasco rochoso, a fundação fica mais complexa, mais cara e mais trabalhosa [01:46].

O tamanho que o cliente pediu não mudou. O que mudou foi o esforço para construir [02:01]. Por isso, o vídeo defende separar a medição do tamanho da medição do esforço, também em software [02:09].

## Pontos de complexidade

A proposta do vídeo é uma régua que meça só o tamanho funcional, sem considerar a tecnologia, a equipe ou os desafios técnicos [02:18]. O nome dado a ela é pontos de complexidade, ou CPs [02:30].

O vídeo lista os princípios dessa régua [02:32]:

- **Objetiva:** negócio e TI falam a mesma língua [02:37].
- **Simples:** é fácil de usar [02:42].
- **Imutável:** a definição de um ponto não muda no meio do projeto [02:44].
- **Desacoplada:** mede só o tamanho, não o esforço [02:50].

## Como os pontos são calculados

Cada funcionalidade é analisada a partir de 10 perspectivas diferentes, e não como uma coisa só [03:06]. O vídeo não lista as dez. Ele cita três exemplos do que a equipe conta [03:22]:

- a quantidade de regras de negócio [03:25];
- o número de campos e botões na tela [03:27];
- as tabelas do banco de dados afetadas [03:29].

Cada perspectiva contribui para uma pontuação final [03:31].

## O caso relatado

O vídeo apresenta o caso de um sistema grande, desenvolvido por uma empresa de energia com prazo crítico. Ele não diz o nome da empresa [03:42].

No começo do projeto, segundo o vídeo, o time gastava 10,34 horas para cada ponto de complexidade entregue [03:48]. Por volta da sprint 15, o número tinha caído para 3,59 horas por ponto [04:13]. O vídeo descreve isso como uma melhoria de quase três vezes [04:20].

Para o vídeo, a melhoria foi possível porque a régua não mudava. Com a métrica de tamanho estável, o time pôde se concentrar nos processos e nas práticas de engenharia [04:42].

## O que muda com uma régua estável

Uma unidade estável e objetiva muda as conversas sobre escopo, planejamento e desempenho, e alinha as pessoas em torno da entrega de valor [04:56]. Trocar a régua de borracha pela régua de aço é, para o vídeo, uma mudança estratégica, e não só um detalhe técnico [05:12].

## Perguntas frequentes

### Por que o vídeo critica os story points?

Porque eles misturam tamanho, esforço, risco e experiência da equipe. A medida resultante é instável [00:34].

### O que são pontos de complexidade no vídeo?

São uma unidade que mede só o tamanho funcional do software, separada do esforço, da tecnologia e da equipe [02:18].

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Dados e decisão](https://mauricio.issei.com.br/temas/dados-e-decisao)

## Sobre o vídeo

Times ágeis vivem cercados por métricas.
Horas, pontos, velocidade, produtividade…
Mas e se o problema não for o time — e sim a régua que usamos para medir?

Neste vídeo, eu proponho uma reflexão direta e prática sobre Story Points, métricas ágeis e tomada de decisão, usando a metáfora da “régua” para questionar modelos tradicionais de estimativa e controle.

Você vai entender:

Por que métricas mal usadas geram pressão, distorções e falsas comparações
Onde Story Points realmente ajudam — e onde eles atrapalham
O risco de transformar métricas em metas
Como líderes e times podem buscar medidas mais saudáveis e eficazes

🎯 Este conteúdo é para você se:

Trabalha com Scrum, Agile ou Kanban
Lidera ou faz parte de times de tecnologia
Já sentiu que “os números não contam a história toda”

Quer decisões melhores, não apenas relatórios mais bonitos

Aqui, o foco não é ensinar uma fórmula mágica, mas provocar a pergunta certa:
👉 Estamos medindo o que realmente importa?

👍 Se esse tema faz sentido para você, curta o vídeo, compartilhe com seu time e se inscreva no canal para mais reflexões sobre Agilidade, Tecnologia e Liderança Técnica.

## Transcrição

_Transcrição automática, não revisada._

[0:00] Olá! Hoje a gente vai mergulhar num tema fundamental para quem desenvolve software medição. Vamos deixar para trás aquelas métricas que mais confundem do que ajudam e buscar algo que seja de fato claro e objetivo. Bom, vamos lá. Essa é a pergunta do 1 milhão de dólares, não é? Por anos e anos, as equipes vêm quebrando a cabeça com isso, usando métodos que, no fim das contas, muitas vezes só geram mais discussão do que clareza. E o coração do problema muitas vezes tá nas ferramentas que a gente usa para medir. A mais famosa delas, os story points ou pontos de história, tem umas falhas bem sérias na sua base. Pensa assim, os story points são uma mistura de várias coisas. Eles juntam o tamanho real de uma funcionalidade com o esforço que a equipe acha que vai levar, o risco envolvido, a experiência de quem vai fazer. O resultado, uma medida super instável. É como tentar construir uma parede reta usando uma régua de borracha que estica e encolhe a cada medição. Simplesmente não funciona. E olha, esse

[1:00] tipo de comentário é muito mais comum do que se imagina. Quando a métrica parece ser algo arbitrário, a confiança vai embora. Isso torna o gerenciamento de escopo um pesadelo e cria um atrito enorme entre a área de negócio e o time de desenvolvimento. Fica óbvio que a gente precisa de um jeito melhor de fazer isso. Pra gente entender a solução, vamos a uma analogia que é bem simples, mas muito, muito poderosa, a de construir uma casa. Primeiro, a gente tem o que se chama de requisitos funcionais. Isso é basicamente a planta da casa. é o que vai ser construído. Uma casa de 344 m² com três quartos, dois banheiros. Esse tamanho é fixo, é objetivo, não muda. E aí vem a segunda parte, os requisitos não funcionais. Isso aqui é o onde e o como. É o terreno. Construir aquela mesmíssima casa de 344 m num terreno plano é uma coisa. Agora, construir ela na beira de um penhasco rochoso, a fundação vai ser muito mais complexa, cara, e vai dar um trabalho imenso. E aqui tá a grande

[2:01] sacada. O tamanho da casa, o que o cliente pediu não mudou. O que mudou drasticamente foi o esforço para construir. E essa é a lição principal. A gente precisa urgentemente separar a medição do tamanho da medição do esforço. Em software, a lógica é exatamente a mesma. Então o que a gente precisa é de uma régua universal para software, uma régua de aço, sabe? Que meça só o tamanho funcional, o o qu, sem se importar com a tecnologia usada, com a equipe ou com os desafios técnicos. E essa régua tem o nome pontos de complexidade ou CPs. O interessante aqui são os princípios que fazem essa régua funcionar. Ela precisa ser objetiva para que todo mundo, negócio e TI, fale a mesma língua. Tem que ser simples, fácil de usar, imutável, porque a definição de um ponto não pode mudar no meio do projeto, né? E o mais importante de tudo, ela é totalmente desacoplada. Ela mede só o tamanho e não o esforço. É como medir a casa em metros quadrados, uma unidade que todo mundo entende e que não muda. OK? Mas aí vem a pergunta:

[3:01] como que esses pontos são calculados de um jeito objetivo? A resposta tá em analisar cada funcionalidade, não como uma coisa só, mas olhando para ela a partir de 10 perspectivas diferentes. Isso garante uma visão bem completa. Com essa abordagem, a análise fica muito mais rica. Em vez de um palpite, de um Eu acho que as equipes de fato avaliam cada uma dessas dimensões. Elas contam a quantidade de regras de negócio, o número de campos e botões na tela, quantas tabelas no banco de dados são afetadas. Cada perspectiva dessas contribui para uma pontuação final que é consistente e objetiva. Certo, a teoria é bonita, mas e na prática? Isso funciona mesmo? Vamos dar uma olhada num caso real de um sistema enorme que foi desenvolvido por uma empresa de energia e que tinha um prazo super crítico. No comecinho do projeto, a produtividade do time era essa aí, 10,34 horas para cada ponto de complexidade de software que eles conseguiam entregar. Esse era o ponto de partida. E por terem essa métrica estável, essa régua de aço, a

[4:03] equipe conseguiu enxergar de verdade onde podia melhorar. Os dados mostravam sprint após sprint onde eles estavam ficando mais eficientes e o resultado. Dá uma olhada nisso. Lá pelo Sprint 15, a produtividade tinha saltado para apenas 3,59 horas por ponto de complexidade. É uma melhoria de quase três vezes. É impressionante. Esse gráfico aqui deixa tudo bem claro. A diferença entre o começo e o fim do projeto é gritante. Eles não estavam só trabalhando mais rápido, eles estavam entregando a mesma quantidade de valor, de tamanho, de software, em muito menos tempo. E sabe por isso foi possível? Porque a régua não mudava. Como a métrica de tamanho era estável, o time pode focar em melhorar os processos, as práticas de engenharia. E isso, meus amigos, é a definição exata de trabalhar de forma mais inteligente. No fim do dia, ter uma unidade de medida que é estável e objetiva transforma tudo, muda

[5:04] completamente as conversas sobre escopo, sobre o planejamento, sobre desempenho e, o mais importante, alinha todo mundo na mesma direção, que é entregar valor de verdade. Essa mudança de uma régua de borracha para uma régua de aço não é só um detalhe técnico, é uma mudança estratégica. É o que permite que as equipes construam produtos melhores e de forma mais rápida. A questão que fica é: o que um time seria capaz de construir com uma régua melhor?
