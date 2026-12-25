# O Padrão Stateful Serverless

O vídeo apresenta o padrão Stateful Serverless, que põe a orquestração de workflows longos dentro do próprio código da aplicação: o modelo de replay com checkpoints, a regra do determinismo, um fluxo de aprovação de despesas comparado ao AWS Step Functions em linhas de código, custo e testes, e o critério para escolher entre as duas abordagens.

Vídeo de Maurício Yokoyama Issei, publicado em 16 de janeiro de 2026 (7 min 2 s).
Assistir: https://www.youtube.com/watch?v=cSl4PiE5tJ8

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O desafio dos workflows longos

Quem trabalha com serverless sabe que processos longos são difíceis: workflows que pausam por dias, esperam uma ação humana e precisam se recuperar de falhas [00:00]. O vídeo apresenta um padrão que muda essas regras [00:00].

Segundo o vídeo, a frustração com as ferramentas tradicionais aparece num erro simples, como uma vírgula fora do lugar, que custa horas de depuração [00:21].

## A orquestração separada do código

Por muito tempo, a solução para esses workflows na AWS foi poderosa, mas complexa: a orquestração virou uma camada separada da lógica da aplicação [00:43]. É o AWS Step Functions, um serviço robusto e visual, bom para coordenar outros serviços da AWS [00:43].

A abordagem dele é baseada em configuração, não em código [01:03]. A lógica do workflow fica num arquivo JSON grande. Quem desenvolve alterna o tempo todo entre o código da aplicação, em Python ou Node, e o arquivo JSON ou YAML que define o fluxo [01:24]. Essa troca de contexto gera sobrecarga e abre espaço para erros [01:24].

## O padrão Stateful Serverless

A proposta é juntar os dois mundos com uma abordagem *code-first* [01:45]. A lógica de orquestração (pausas, esperas e etapas) passa a morar no próprio código da aplicação [01:45]. É como escrever uma função comum, com uma diferença: ela não esquece onde parou, mesmo que a pausa dure dias [02:05].

Segundo o vídeo, é uma tendência de mercado: a Azure tem as Durable Functions desde 2017, a Cloudflare tem os Durable Objects, e a entrada da AWS confirma a mudança [02:05]. Na AWS, o recurso se chama Lambda durable functions, e a documentação diz que esses workflows podem rodar por até um ano [02:28].

## O modelo de replay

Como uma função pausa por dias sem estourar a conta de computação [02:28]? A resposta é o modelo de replay [02:49]. A função roda até um ponto de pausa. O serviço grava o estado atual num checkpoint e desliga a função. Durante a espera, o custo de computação é zero [02:49].

Na hora de continuar, a função começa de novo, e o serviço usa o checkpoint para pular o que já foi feito e retomar do ponto onde parou [02:49]. A documentação da AWS descreve o mesmo mecanismo: reexecutar do começo pulando o trabalho concluído [03:10].

Segundo o vídeo, há uma regra de ouro: o código de orquestração precisa ser determinístico, ou seja, com as mesmas entradas, produzir sempre o mesmo resultado [03:10]. Números aleatórios e a data e hora atual não podem ser gerados no meio da orquestração; precisam ficar dentro de etapas próprias, que também vão para o checkpoint [03:31].

## Um exemplo: aprovação de despesas

O vídeo resume os ganhos em três: código mais simples, testes mais fáceis e economia de custo [03:31].

O exemplo é um fluxo de aprovação de despesas: validar o relatório, esperar a aprovação do gerente (que pode levar dias) e só então processar o pagamento [03:53].

- Com Step Functions: várias funções Lambda ligadas por uma máquina de estados. Segundo o vídeo, o arquivo de definição em JSON passa de 150 a 180 linhas de configuração [04:15].
- Com o padrão Stateful Serverless: o workflow inteiro vira uma função Python de cerca de 100 linhas, com a lógica de negócio e a orquestração no mesmo lugar [04:15]. Fica mais fácil de ler e de manter [04:35].

## Custo e testes

Segundo o vídeo, num cenário de 50.000 execuções por mês, a orquestração custaria cerca de 25 dólares com Step Functions e cerca de 4,50 dólares com durable functions, uma redução de 82% [04:35]. Para o vídeo, o motivo principal é não pagar computação durante as esperas longas [04:57].

Para o vídeo, a maior mudança está nos testes [04:57]. Se o workflow é só código, dá para testá-lo localmente com as ferramentas de sempre. É possível simular o workflow de uma semana inteira e rodar o teste em milissegundos, sem subir nada para a nuvem [05:18].

## Quando usar cada um

O Step Functions não sai de cena: a questão é escolher a ferramenta certa [05:39].

- Durable functions servem melhor quando o workflow é principalmente lógica de negócio dentro de funções Lambda, com esperas longas, e quando testes unitários e custo são prioridade [05:39].
- O Step Functions continua melhor para orquestrar vários serviços da AWS, quando a visualização do fluxo importa para auditoria ou para pessoas não técnicas, ou quando a ramificação é tão complexa que um diagrama ajuda [06:00].

A documentação da AWS faz a mesma divisão: durable functions para workflows acoplados à lógica de negócio; Step Functions para orquestração entre serviços [06:00].

Para o vídeo, o padrão é uma nova forma de pensar arquitetura: simplifica o desenvolvimento, reduz custos e muda os testes [06:21]. A pergunta final: com a lógica do workflow direto no código, que aplicações novas dá para construir, como agentes orquestrando tarefas e sistemas distribuídos mais sofisticados [06:42]?

## Perguntas frequentes

### Como uma função serverless pausa por dias sem custo de computação?

Pelo modelo de replay: na pausa, o serviço grava um checkpoint e desliga a função. Na retomada, a função roda de novo e pula o que já foi feito [02:49].

### Quando o Step Functions é a melhor escolha?

Quando é preciso orquestrar vários serviços da AWS, quando o fluxo visual ajuda na auditoria ou quando a ramificação é tão complexa que um diagrama ajuda muito [06:16].

## Fontes

- [Lambda durable functions - AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html): Guia do desenvolvedor do AWS Lambda. Sustenta que as durable functions criam aplicações e workflows de vários passos que rodam por até um ano, usam checkpoints para acompanhar o progresso e se recuperam de falhas por replay, reexecutando do começo e pulando o trabalho já feito, que as esperas suspendem a execução sem cobrança de computação, as linguagens suportadas e a comparação com o Step Functions: durable functions para workflows acoplados à lógica de negócio dentro do Lambda; Step Functions para orquestrar vários serviços da AWS com DSL em grafo ou designer visual.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Cloud e confiabilidade](https://mauricio.issei.com.br/temas/cloud-e-confiabilidade)

## Sobre o vídeo

Neste vídeo você vai entender, de forma clara e estruturada, o que é o padrão Stateful Serverless e por que ele está se tornando uma peça essencial na arquitetura de sistemas modernos. Exploramos as diferenças entre stateful e stateless, como aplicar serverless mantendo informações de estado, quando optar por cada abordagem e quais são os desafios e benefícios para aplicações em nuvem e backend distribuído.
Este conteúdo é ideal para desenvolvedores, arquitetos de software, engenheiros de backend, líderes de tecnologia e times de DevOps que querem dominar padrões sofisticados de arquitetura escalável.

O que você vai aprender neste vídeo:
• O que significa Stateful Serverless e como se compara com stateless e serverless tradicional
• Quando e por que usar arquiteturas stateful em ambientes serverless
• Padrões, desafios e boas práticas para gestão de estado em nuvem
• Exemplos de uso em sistemas reais e cenários escaláveis
• Desempenho, consistência de dados e escolha tecnológica

Benefícios para você:
✔ Compreender arquiteturas cloud-native avançadas
✔ Saber tomar decisões arquiteturais mais acertadas
✔ Otimizar escalabilidade e confiabilidade de seus sistemas
✔ Aumentar a eficiência ao adotar serverless sem perder contexto ou histórico

Assuntos relacionados:
#Serverless #ArquiteturaCloud #Stateful #Stateless #Backend #SoftwareEngineering #DevOps #CloudComputing

## Transcrição

_Transcrição automática, não revisada._

[0:00] Olha, quem trabalha com arquitetura serverless sabe que gerenciar processos complexos e de longa duração é um baita desafio, né? A gente tá falando de workflows que precisam pausar por dias, esperar por alguma ação humana, se recuperar de falhas. Tudo isso pode virar uma grande dor de cabeça. Mas hoje vamos dar uma olhada num padrão que tá mudando completamente as regras desse jogo. Para começar, saca só essa citação. Ela resume perfeitamente a frustração que muita gente já sentiu com as ferramentas tradicionais de orquestração. Imagina só um erro simples, uma vírgula fora do lugar, custando horas de depuração. É aquela coisa, um errinho bobo que queima precioso de desenvolvimento. Então, por muito tempo, a principal solução para esses workflows complexos na AWS era assim: Poderosa, mas vamos combinar, bem complexa também. A orquestração acabou virando uma camada totalmente separada, bem distante da lógica principal da aplicação. A gente vai falando, claro, do AWS Step Functions. É um serviço

[1:01] super robusto, visual, excelente para coordenar vários outros serviços da AWS. O ponto central, no entanto, é que a abordagem dele é baseada em configuração, não em código. O lance é que toda a lógica do seu workflow, ela fica dentro de um arquivo Jason gigante. E é aí que a coisa complica. Quem desenvolve acaba tendo que pular de um mundo pro outro o tempo todo. De um lado, o código da aplicação, sei lá, em Python ou Node, onde tá a regra de negócio de verdade. Do outro, esse arquivo de configuração em Jon ou Yamo, que define o fluxo. Essa troca de contexto constante gera uma sobrecarga e abre espaço para erros, como aquela vírgula extra. Mas e se desce para juntar esses dois mundos? Pois é, exatamente essa proposta do padrão Stateful Serverless. É uma mudança de paradigma, uma abordagem que a gente chama de code first, onde o código vem em primeiro lugar na hora de construir os workflows. A ideia é super simples, na verdade. Em vez de ter um arquivo de configuração separado, a lógica de orquestração, as pausas, as esperas, as

[2:02] etapas do processo, agora mora dentro do próprio código da aplicação. Pense nisso, como escrever uma função normal, só que essa função tem um super poder. Ela nunca esquece onde parou, mesmo que a pausa dure dias. E olha, isso não é uma coisa isolada, tá? É uma tendência forte no mercado. A Eure já tem as durable functions funcionando desde 2017. A Cloud Flir tem os durable objects. A entrada da AWS nesse jogo, seja com o nome que for, só confirma que o jeito de pensar em orquestração serverless tá mudando de verdade, tá? Mas aí vem a pergunta de 1 milhão de dólares, né? Como é que uma função pode pausar por dias sem estourar a conta de computação no final do mês? A resposta tá num mecanismo muito, muito engenhoso. O pulo do gato tá nesse negócio chamado modelo de replay. Funciona assim, a sua função roda, chega num ponto de pausa, aí o serviço bem esperto tira uma foto do estado atual, um checkpoint, e desliga a função. Simples assim. Custo de computação durante a espera, zero.

[3:04] Quando chega a hora de continuar, a função é iniciada de novo, mas o serviço usa aquele checkpoint para lembrar tudo que já foi feito e pula direto pro ponto onde parou. é genial e super econômico. Mas para essa máquica toda funcionar, tem uma regra de ouro, uma única regra importantíssima. O código de orquestração precisa ser determinístico. O que isso quer dizer? Quer dizer que com as mesmas entradas, ele tem que produzir sempre o mesmo resultado. Então, nada de gerar números aleatórios ou pegar a data e hora atual ali no meio da orquestração. Essas coisas precisam ser feitas dentro de etapas específicas que também são salvas no checkpoint. Beleza? entendido como funciona. Mas na prática o que a gente ganha com isso? Basicamente três coisas. Um código muito mais simples, uma forma de testar que é sério revolucionária e uma economia de custos bem considerável. Para ficar mais concreto, vamos pegar um exemplo clássico que todo mundo entende, um fluxo de aprovação de despesas. Ele precisa validar um relatório a esperar a aprovação de um gerente, o que pode levar dias e só depois processar o

[4:06] pagamento. No jeito antigo com o step functions, isso seria um quebra-cabeça. Várias funções lâmbidas separadas conectadas por uma state machine bem complexa. A gente tá falando de um arquivo de definição em Jason que passa fácil das 150 a 180 linhas de pura configuração. Agora, olha a diferença. Com o padrão Stateful Servus, o workflow inteiro vira uma única função Python, umas 100 linhas de código, talvez. A lógica de negócio em orquestração, tudo junto, no mesmo lugar. Fica muito mais fácil de ler, de entender e, principalmente, de dar manutenção. E quando a gente fala de custo, bom, a diferença é absurda. Imagina um cenário com 50.000 execuções de workflow por mês. Com step functions, o custo da orquestração ficaria ali na casa dos 25. Já com as durable functions, esse custo despenca para cerca de $4.50. E o motivo principal é aquele que a gente falou, não tem cobrança de computação durante os longos períodos de espera. Isso é uma redução de 82% ou no

[5:09] custo de orquestração. É muita grana, especialmente para quem roda esse tipo de aplicação em larga escala. Mas para mim, a maior virada de chave e o que realmente muda o dia a dia de quem desenvolve é a parte de testes. Pensa só, se o workflow agora é só código, a gente pode testar ele localmente na nossa máquina. Dá para usar as ferramentas que a gente já conhece, como pest. É possível simular o workflow de uma semana inteira e rodar o teste em milissegundos, sem precisar subir nada pra nuvem. Isso é sensacional pra produtividade. OK? Então, quer dizer que a gente joga o step functions fora e só usa isso agora? Não, de jeito nenhum. A questão é saber escolher a ferramenta certa pro trabalho certo. Dá para resumir bem assim: as durable functions ou o padrão stateful serverless vão brilhar quando o seu workflow for principalmente baseado em lógica de negócio dentro de lambdas com longas esperas e quando testes unitários de otimização de custos forem prioridade. Já o step functions continua sendo o rei

[6:10] quando é preciso orquestrar múltiplos serviços da AWS, quando a visualização do fluxo é importante pra auditoria ou para pessoas não técnicas, ou quando a lógica de ramificação é tão complexa que um diagrama visual ajuda muito. No fim das contas, o padrão Stateful Servus é mais do que só uma nova ferramenta, é uma nova maneira de pensar arquitetura de software. Ele simplifica o desenvolvimento, reduz drasticamente os custos e, na minha opinião, revoluciona os testes. E aí fica a pergunta no ar. Se agora a gente pode colocar a lógica do workflow direto no nosso código, removendo essa barreira, que tipos de aplicações novas, mais complexas e inteligentes a gente consegue construir? Pensem agentes de orquestrando tarefas, em sistemas distribuídos mais sofisticados. As portas estão abertas.
