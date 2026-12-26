# Máquina do Tempo de Software: Dominando CQRS e Event Sourcing em Microsserviços

O vídeo explica CQRS e Event Sourcing como uma máquina do tempo do software: separar comandos de consultas, guardar cada mudança como evento imutável, reconstruir estados passados, aplicar isso a auditoria e rastreabilidade, montar a arquitetura serverless na AWS e respeitar o alerta de Martin Fowler sobre complexidade.

Vídeo de Maurício Yokoyama Issei, publicado em 21 de maio de 2026 (6 min 52 s).
Assistir: https://www.youtube.com/watch?v=uPJUQKIlzFM

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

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

## Fontes

- [CQRS](https://www.martinfowler.com/bliki/CQRS.html): Texto de Martin Fowler (bliki, 14/7/2011). Sustenta que o CQRS divide o modelo conceitual em modelos separados para atualizar e para exibir, que a abordagem dominante trata os dados como CRUD e que muitos sistemas cabem nesse modelo, que o CQRS é um salto mental significativo, que para a maioria dos sistemas ele traz complexidade arriscada, que deve ser usado só em partes do sistema (um bounded context) e que combina com Event Sourcing.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Especificação e desenvolvimento](https://mauricio.issei.com.br/temas/especificacao-e-desenvolvimento), [Cloud e confiabilidade](https://mauricio.issei.com.br/temas/cloud-e-confiabilidade)

## Sobre o vídeo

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

## Transcrição

_Transcrição automática, não revisada._

[0:00] Olha só como a arquitetura de software moderna tá evoluindo. A gente tá saindo daquele sistema simples que sofrem de uma verdadeira perda de memória e indo direto pro que dá para chamar de máquinas do tempo indestrutíveis. O objetivo desta nossa análise hoje é entender exatamente como transformar o gerenciamento de dados em ambientes críticos. Basicamente como garantir que a história nunca, mas nunca mesmo, seja apagada. Para dar um panorama do que a gente vai ver, o nosso roteiro passa pelos limites do CRUD clássico. Depois a gente entra de cabeça no CQRS e no eventourcing, funcionando como memória. Em seguida, vamos ver a questão da rastreabilidade, algumas aplicações no mundo real e para fechar, a arquitetura na prática e os cuidados que a gente precisa ter. Ponto número um, os limites do CRUDE ou quando os sistemas simplesmente esquecem. Sabe, naqueles sistemas tradicionais de criar, ler, atualizar e deletar, ou até nas filas de mensagens efêmeras, tudo funciona super bem no começo, mas conforme a complexidade vai aumentando, eles sofrem

[1:01] de uma falha bem grave, a amnésia. Toda a história e o contexto vão ralo abaixo no exato segundo em que um registro atualizado com uma informação nova. Agora imagina só o poder de um sistema que não esquece absolutamente nada. Isso levanta uma pergunta fascinante. E se a nossa aplicação pudesse viajar no tempo para qualquer estado do passado, em vez de só mostrar aquele dado atual que acabou de ser sobrescrito e perdido para sempre? E aqui a gente vê o problema central bem desenhado. O padrão crude tradicional meio que força a barra usando uma única representação conceitual, tanto para ler quanto para gravar os dados. E bom, isso acaba quebrando quando a gente tem regras e validações mais complexas. Já o CRS traz uma divisão arquitetural bem nítida, separando totalmente os modelos de atualização e de exibição das informações. O que nos leva ao ponto dois, introdução ao CQRS, dividindo as responsabilidades. A grande virada de chave de tudo isso é justamente o CQRS, que é a segregação de responsabilidade de comando e consulta. A regra de ouro aqui é super simples. Uma operação ou

[2:03] ela retorna um estado ou ela altera esse estado, mas nunca os dois ao mesmo tempo. Separar as operações em comandos para alterar e consultas para ler traz uma flexibilidade gigante e abre as portas pra gente escalar o sistema de forma totalmente independente. Vamos pro ponto três. Event sourcing como memória é o nosso registro indestrutível. Em vez de simplesmente guardar o estado atual e jogar o resto fora, o eventourcing funciona como uma memória de longo prazo pro nosso software. Ele trata cada mudança de estado como um evento imutável, um fato que aconteceu. Esses eventos são gravados em um log que só aceita adições, o famoso appendly. É o registro definitivo e intocável do sistema. E o estado atual, ele é simplesmente derivado da reprodução de todos esses eventos ao longo do tempo. Olha que interessante essa comparação entre o eventourcing e os sistemas baseados em filas de mensagens. Tem uma diferença que muda o jogo aqui. Enquanto uma fila normal atua como um buffer temporário que joga a mensagem fora assim que ela é consumida, o armazenamento de eventos guarda aquilo

[3:04] para sempre. Ou seja, múltiplos consumidores, de forma totalmente independente podem acessar esses mesmos dados em tempos e ritmos diferentes, sem perigo nenhum da informação se perder. Ponto quatro, rastreabilidade e capacidade de repetição. É aqui que entram os superperes do sistema. E eu chamo de super poderes porque eles transformam completamente a resiliência do software. Primeiro, o sistema passa a ter trilhas de auditoria irrefutáveis com o rastreamento forense de absolutamente tudo. Segundo, a gente ganha uma resiliência absurda após falhas massivas, porque os serviços podem simplesmente voltar a processar lendo os eventos que perderam enquanto estavam fora do ar. E a melhor parte, a capacidade de repetição. Dá para rodar consultas de viagem no tempo, reprocessando eventos passados para aplicar novas regras de negócio. É literalmente como pegar a fita cassete de um banco de dados corrompido, rebobinar e reconstruir tudo do zero. Parte cinco. Aplicações no mundo real. Falando especificamente de farma e

[4:04] conformidade. Vamos tirar um pouco da teoria e ver o impacto prático disso tudo. Tem uma frase muito boa da Mint Medical, que é uma empresa de software para ensaios clínicos. Eles falam sobre o princípio de não deixar nenhum dado para trás. E o eventourcing executa isso com perfeição. Em um ensaio clínico, entender o contexto do porque uma medição mudou é tão crítico quanto o valor final em si. E gravar cada passo como um evento preserva todo o ciclo de vida daquela informação. Imagina isso pra área de compliance. Aqueles regulamentos rigorosos da FDA, como a exigência 21 CFR parte 11, deixam de ser um pesadelo. Ao contrário das tabelas de auditoria tradicionais, que estão super sujeitas a bugs e podem ficar fora de sincronia com os dados reais, o log de eventos já nasce como a trilha de auditoria perfeita. Ele é gerado por computador, tem carimbo de data e hora e é 100% inalterável. Se a gente olhar pra logística complexa de medicamentos, mapear cada ação significativa como um evento distinto cria uma cadeia de custódia completa. Pensa só, recebeu a

[5:06] matériapra, produziu o lote, despachou. Se der um problema de refrigeração no meio do caminho ou precisar de um recall, o rastreamento é rápido e preciso. O armazenamento lembra de tudo, da fábrica até a ponta. Então, não estamos falando só de código, mais é sobre garantir de verdade que o medicamento chegue seguro. E agora, ponto seis, arquitetura e cuidados. Como construir isso do jeito certo? Se a gente for montar isso num ambiente totalmente servess na WS, a coisa fica bem desenhada em etapas claras. As funções comandam lambda ficam responsáveis por processar e salvar as gravações. Aí entra o Dynamo B Streams agindo como aquela camada de sincronização, pegando um registro temporal e ordenado de tudo que mudou. E por fim, as funções query lambida alimentam os bancos de leitura de forma independente. Isso isola o tráfego e garante uma baita performance. Mas sendo bem pragmáticos, a gente precisa ouvir os veteranos da indústria. O Martin Fuller, que é uma referência em arquitetura, dá um aviso bem direto

[6:07] contra o excesso de complexidade. Ele diz que o CQRS é um salto mental significativo. Se o seu domínio de negócios resolve bem a vida com crude simples, forçar um CRS pode atrasar a equipe e trazer um risco desnecessário. É um padrão incrível, com certeza, mas é uma ferramenta pesada feita para resolver problemas reais de alta escala ou de auditoria super estrita. Então, antes de sair implementando essa verdadeira máquina do tempo, vale a pena fazer uma reflexão estratégica. A arquitetura atual tá lembrando da história e evoluindo com ela ou tá ativamente apagando informações preciosas a cada atualização? A resposta para essa pergunta é o que vai definir o futuro da integridade dos dados na nossa aplicação. Fica aí o questionamento pra gente pensar.
