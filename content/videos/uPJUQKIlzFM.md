---
id: uPJUQKIlzFM
slug: maquina-do-tempo-de-software-dominando-cqrs-e-event
status: publicado
temas:
  - especificacao-e-desenvolvimento
  - cloud-e-confiabilidade
resumo: "O vídeo explica CQRS e Event Sourcing como uma máquina do tempo do software: separar comandos de consultas, guardar cada mudança como evento imutável, reconstruir estados passados, aplicar isso a auditoria e rastreabilidade, montar a arquitetura serverless na AWS e respeitar o alerta de Martin Fowler sobre complexidade."
fontes:
  - url: https://www.martinfowler.com/bliki/CQRS.html
    titulo: "CQRS"
    sustenta: "Texto de Martin Fowler (bliki, 14/7/2011). Sustenta que o CQRS divide o modelo conceitual em modelos separados para atualizar e para exibir, que a abordagem dominante trata os dados como CRUD e que muitos sistemas cabem nesse modelo, que o CQRS é um salto mental significativo, que para a maioria dos sistemas ele traz complexidade arriscada, que deve ser usado só em partes do sistema (um bounded context) e que combina com Event Sourcing."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: "Máquina do Tempo de Software: Dominando CQRS e Event Sourcing em Microsserviços"
  publicado_em: 2026-05-21
  duracao: PT6M52S
  descricao: |-
    Você já imaginou ter uma "máquina do tempo" no seu software, capaz de reconstruir qualquer estado do passado e investigar problemas passo a passo?
     Neste vídeo explicativo, desvendamos os padrões arquiteturais avançados de CQRS (Command Query Responsibility Segregation) e Event Sourcing para a construção de microsserviços modernos e escaláveis!
    Na maioria dos sistemas tradicionais baseados em CRUD (Criar, Ler, Atualizar e Excluir), o histórico de alterações dos dados é perdido a cada nova atualização
    . Com o Event Sourcing, cada mudança de estado do sistema é registrada como um evento imutável em um log (ou event store), que se torna a fonte única e absoluta de verdade
    .
    Para extrair o máximo de performance e flexibilidade desse modelo, combinamos o Event Sourcing com o CQRS. O CQRS é um padrão que divide e separa as responsabilidades dos modelos de leitura (consultas/queries) e gravação (comandos), permitindo escalar e otimizar cada lado de forma independente
    .
    Neste vídeo, você vai aprender: ✅ O fim do CRUD tradicional: Por que sistemas complexos exigem a separação entre comandos e consultas
    . ✅ A Máquina do Tempo dos Dados: Como o Event Sourcing garante rastreabilidade total, auditorias 100% confiáveis e a capacidade de fazer o "replay" de eventos do passado para simular ou corrigir estados
    . ✅ Arquitetura na Nuvem e Serverless: Como aplicar esses conceitos na prática usando provedores em nuvem, integrando serviços como AWS Lambda, Amazon DynamoDB Streams, filas SQS e bancos de leitura otimizados
    . ✅ Desafios do Mundo Real: Quais são os desafios pós-implantação (como lidar com a consistência eventual e o versionamento de eventos) e como se preparar para eles
    .
    Embora o CQRS adicione complexidade à sua arquitetura, os benefícios para domínios de negócios complexos, alta concorrência e exigências regulatórias rigorosas são inestimáveis
    .

    #CQRS #EventSourcing #Microservices #SoftwareArchitecture #AWS #Serverless #DesenvolvimentoDeSoftware #Tech
  miniatura: https://i.ytimg.com/vi/uPJUQKIlzFM/maxresdefault.jpg
  visualizacoes: 21
  playlists: []
  legenda: automatica
  links_descricao: []
  coletado_em: 2026-11-07T22:16:07Z
---
## Sistemas que esquecem

A arquitetura de software está saindo de sistemas que perdem a memória e indo para sistemas que funcionam como máquinas do tempo [00:00]. O objetivo do vídeo é mostrar como garantir que a história dos dados nunca seja apagada [00:20].

O roteiro passa pelos limites do CRUD, pelo CQRS, pelo Event Sourcing como memória, pela rastreabilidade, por aplicações reais e pela arquitetura na prática, com seus cuidados [00:20].

## Os limites do CRUD

Nos sistemas tradicionais de criar, ler, atualizar e excluir (CRUD), e nas filas de mensagens que descartam o que já foi lido, tudo funciona bem no começo [00:41]. Com a complexidade, aparece a amnésia: a história e o contexto se perdem no momento em que um registro é atualizado [01:03].

A pergunta do vídeo: e se a aplicação pudesse voltar a qualquer estado do passado, em vez de mostrar só o dado atual que acabou de ser sobrescrito [01:03]?

O CRUD usa uma única representação conceitual para ler e para gravar. Para o vídeo, esse modelo quebra quando as regras e as validações ficam complexas [01:23]. O CQRS separa os modelos de atualização e de exibição [01:23].

## CQRS: comandos e consultas

CQRS (Command Query Responsibility Segregation) é a segregação de responsabilidade entre comando e consulta [01:45]. A regra, segundo o vídeo, é simples: uma operação retorna um estado ou altera esse estado, nunca as duas coisas [01:45].

Separar comandos (que alteram) de consultas (que leem) dá flexibilidade e permite escalar cada lado de forma independente [02:05].

## Event Sourcing como memória

Em vez de guardar só o estado atual e jogar o resto fora, o Event Sourcing trata cada mudança de estado como um evento imutável, um fato que aconteceu [02:25]. Os eventos vão para um log que só aceita acréscimos (*append-only*). O estado atual é derivado da reprodução de todos os eventos ao longo do tempo [02:42].

A diferença para uma fila de mensagens é importante. A fila é um buffer temporário que descarta a mensagem depois do consumo. O armazenamento de eventos guarda tudo [02:46]. Vários consumidores podem ler os mesmos dados em tempos e ritmos diferentes, sem perda de informação [03:06].

## Rastreabilidade e repetição

O vídeo lista três ganhos [03:06]:

- Trilhas de auditoria completas, com rastreamento de tudo o que aconteceu [03:27].
- Recuperação depois de falhas grandes: os serviços voltam a processar lendo os eventos que perderam enquanto estavam fora do ar [03:27].
- Repetição (*replay*): consultas de viagem no tempo, que reprocessam eventos passados para aplicar regras novas ou reconstruir um banco corrompido [03:48].

## Aplicações em farma e conformidade

Segundo o vídeo, a Mint Medical, empresa de software para ensaios clínicos, defende o princípio de não deixar nenhum dado para trás [04:08]. Num ensaio clínico, entender por que uma medição mudou é tão importante quanto o valor final, e gravar cada passo como evento preserva o ciclo de vida da informação [04:11].

Segundo o vídeo, regras da FDA como a 21 CFR Parte 11 ficam mais fáceis de atender. As tabelas de auditoria tradicionais podem ter bugs e sair de sincronia com os dados reais. O log de eventos já é a trilha de auditoria: gerado por computador, com data e hora, e inalterável [04:33].

Na logística de medicamentos, cada ação vira um evento: matéria-prima recebida, lote produzido, lote despachado. Isso forma uma cadeia de custódia completa [04:54]. Se houver falha de refrigeração ou recall, o rastreamento é rápido e preciso, da fábrica até a ponta [04:54].

## A arquitetura serverless na AWS

Num ambiente serverless na AWS, o vídeo divide o fluxo em etapas [05:15]:

- Funções Lambda de comando processam e gravam as alterações [05:36].
- O DynamoDB Streams é a camada de sincronização, que o vídeo descreve como o registro ordenado do que mudou [05:36].
- Funções Lambda de consulta alimentam os bancos de leitura de forma independente, o que isola o tráfego e melhora o desempenho [05:36].

## O alerta sobre complexidade

Martin Fowler, referência em arquitetura, avisa contra o excesso de complexidade. Para ele, o CQRS é um salto mental significativo, e para a maioria dos sistemas traz complexidade arriscada [05:57]. Se o domínio funciona bem com CRUD simples, forçar o CQRS pode atrasar a equipe [05:57]. Fowler recomenda usar o padrão só em partes específicas do sistema, não no sistema inteiro.

O vídeo resume: é uma ferramenta pesada, para problemas reais de alta escala ou de auditoria rigorosa [06:19]. A reflexão final é se a arquitetura atual lembra da história e evolui com ela ou apaga informação a cada atualização [06:19]. A resposta define a integridade dos dados da aplicação [06:40].

## Perguntas frequentes

### Qual a diferença entre CQRS e Event Sourcing?

CQRS separa os modelos de gravação (comandos) e de leitura (consultas) [01:45]. Event Sourcing guarda cada mudança de estado como evento imutável e deriva o estado atual desses eventos [02:25]. Os dois costumam andar juntos, mas são padrões diferentes.

### Quando não usar CQRS?

Quando o domínio funciona bem com CRUD simples. Nesse caso, forçar o CQRS pode atrasar a equipe e trazer um risco desnecessário [06:13].
