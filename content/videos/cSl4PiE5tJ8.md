---
id: cSl4PiE5tJ8
slug: o-padrao-stateful-serverless
status: publicado
temas:
  - cloud-e-confiabilidade
resumo: "O vídeo apresenta o padrão Stateful Serverless, que põe a orquestração de workflows longos dentro do próprio código da aplicação: o modelo de replay com checkpoints, a regra do determinismo, um fluxo de aprovação de despesas comparado ao AWS Step Functions em linhas de código, custo e testes, e o critério para escolher entre as duas abordagens."
fontes:
  - url: https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html
    titulo: "Lambda durable functions - AWS Lambda"
    sustenta: "Guia do desenvolvedor do AWS Lambda. Sustenta que as durable functions criam aplicações e workflows de vários passos que rodam por até um ano, usam checkpoints para acompanhar o progresso e se recuperam de falhas por replay, reexecutando do começo e pulando o trabalho já feito, que as esperas suspendem a execução sem cobrança de computação, as linguagens suportadas e a comparação com o Step Functions: durable functions para workflows acoplados à lógica de negócio dentro do Lambda; Step Functions para orquestrar vários serviços da AWS com DSL em grafo ou designer visual."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: O Padrão Stateful Serverless
  publicado_em: 2026-01-16
  duracao: PT7M2S
  descricao: |-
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
  miniatura: https://i.ytimg.com/vi/cSl4PiE5tJ8/maxresdefault.jpg
  visualizacoes: 18
  playlists: []
  legenda: automatica
  links_descricao: []
  coletado_em: 2026-11-07T22:16:07Z
---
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
