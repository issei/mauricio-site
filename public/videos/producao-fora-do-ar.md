# Produção Fora do Ar

O vídeo é um guia para quando a produção cai: as fases do ciclo de vida de um incidente, a fadiga de alertas e o alerta pela dor do usuário, a matriz de severidade, o relato do usuário como sinal, o raio de explosão, a correlação com mudanças, os papéis de comando, a comunicação, a remediação sem atalhos e o postmortem sem culpa.

Vídeo de Maurício Yokoyama Issei, publicado em 4 de fevereiro de 2026 (9 min).
Assistir: https://www.youtube.com/watch?v=-t8RfEvirds

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## Quando o sistema crítico para

Quando um sistema crítico para, o tempo vira o inimigo: cada segundo fora do ar afeta clientes, receita e reputação [00:00]. O vídeo não é só sobre apagar incêndios. É um guia para transformar uma queda em produção numa chance de fortalecer o sistema, para equipes de engenharia e lideranças de negócio [00:00].

Segundo o vídeo, uma citação de George Santayana sobre repetir o passado é o pilar da engenharia de confiabilidade de sites (SRE) [00:20]. Um incidente que acontece duas vezes deixou de ser um bug e virou um problema de processo. A meta não é zero falhas, que é utopia, mas nunca cometer o mesmo erro duas vezes [00:43].

O vídeo percorre as fases do ciclo de vida de um incidente, do primeiro sinal de fumaça à reconstrução, para que a estrutura termine mais forte do que antes [00:43].

## O alerta e a fadiga de alertas

Tudo começa com um pulso eletrônico: um alerta automático no Slack ou um pager que vibra de madrugada. A calma e a precisão nos primeiros minutos decidem se o incidente se resolve em instantes ou vira uma crise de horas [01:03].

O inimigo silencioso é a fadiga de alertas [01:25]. Uma equipe que recebe 300 alertas por dia sobre picos de CPU que se resolvem sozinhos passa a ignorá-los. No meio do ruído, o alerta crítico sobre a falha no gateway de pagamento pode passar despercebido [01:25].

Segundo o vídeo, a lição do SRE do Google é alertar pela dor do usuário, não pela dor do servidor [01:45]. Um pico de CPU é problema do sistema; uma falha na finalização da compra é problema do negócio. A prioridade são os alertas que medem a experiência do cliente: latência, taxa de erros e saturação [02:06].

## A severidade

Com o alerta confirmado, a primeira ação é dar nome ao tamanho do problema [02:06]. A matriz de severidade (SEV) é a linguagem comum entre engenharia, produto e liderança [02:06]:

- SEV1: a casa está pegando fogo. Todos a postos em menos de 5 minutos, 24 horas por dia, 7 dias por semana [02:26].
- SEV4: um problema menor, que pode esperar o próximo ciclo de desenvolvimento [02:26].

## O relato do usuário

Nem sempre o primeiro sinal vem dos sistemas. Às vezes vem de uma pessoa frustrada, e esse relato revela falhas sutis que os dashboards verdes não detectam [02:46].

O monitoramento é proativo e se baseia em dados objetivos, como métricas de latência. O relato do usuário é reativo e subjetivo [02:46]. Ele lembra que, mesmo com tudo verde, a experiência do cliente pode estar quebrada [03:07].

A mensagem que chega ao suporte costuma ser vaga e carregada de emoção. O papel da equipe de sustentação é agir como detetive e tradutor e transformar a frustração num relatório de bug útil [03:07]. O processo tem três passos [03:28]:

1. Os fatos: o quê, quando, onde e quem foi afetado [03:28].
2. Os passos exatos para reproduzir o erro, como uma receita [03:48].
3. As evidências: capturas de tela, vídeos e logs, sempre anonimizando os dados pessoais do usuário [03:48].

## O tamanho do estrago

Com o incidente confirmado, a pergunta é: qual o tamanho do estrago [04:10]? O raio de explosão (*blast radius*) diz se o problema está num único usuário, num grupo, numa região ou em toda a base de clientes [04:10]. A resposta decide se basta um copo d'água ou se é preciso chamar todos os bombeiros da cidade [04:31].

Uma das técnicas de diagnóstico mais fortes é a correlação de eventos: o que mudou no sistema nos últimos minutos ou horas [04:31]? Um deploy novo, uma configuração alterada, uma *feature flag* [04:52]. Alinhar o início do incidente com o histórico de mudanças costuma apontar direto para a causa [04:52].

## Comando e comunicação

Num incidente grave, o caos chega rápido: dezenas de pessoas numa chamada, todos falando ao mesmo tempo. A saída é uma estrutura clara de comando e comunicação [04:52].

O vídeo cita frameworks como o ITIL e o modelo de SRE do Google, com papéis claros [05:13]. O livro de SRE do Google descreve uma divisão parecida: comando, trabalho operacional, comunicação e planejamento, com um documento vivo do estado do incidente. No vídeo, os papéis são:

- Comandante do incidente: não escreve código; coordena a resposta e protege a equipe de distrações [05:13].
- Líder técnico: foca em resolver o problema [05:13].
- Gerente de comunicação: é a ponte com o resto da empresa [05:34].
- Escriba: documenta tudo para a análise posterior [05:34].

A primeira comunicação externa mantém a confiança dos interessados. Ela não precisa trazer a solução, mas precisa reconhecer o problema, confirmar que há investigação e dizer quando sai a próxima atualização [05:34]. Isso reduz a ansiedade e evita que a engenharia seja interrompida a cada 5 minutos [05:55].

## A remediação

Com a situação estável, o foco vai para a remediação. Sob pressão, a tentação de atalhos é enorme; o objetivo é escolher a solução certa para o momento [05:55].

De um lado está a abordagem estruturada, com hipóteses, evidências e colaboração [06:17]. Do outro, o *cowboy coding*: um engenheiro sozinho, sem revisão, aplica uma correção direto em produção. Parece mais rápido, mas cria um risco sistêmico grande [06:37].

Nem toda solução é definitiva. Num incidente grave, a prioridade é restaurar o serviço [06:37]. Isso pode ser uma mitigação, como reiniciar um servidor para liberar memória, ou um contorno (*workaround*), como desligar uma funcionalidade não essencial. A correção da causa raiz vem depois. O importante é pesar velocidade, risco e eficácia em cada decisão [06:58].

## O postmortem sem culpa

O serviço voltou, mas o trabalho não acabou: o incidente só termina quando as lições são aprendidas e o sistema fica mais forte [07:19]. A base é a cultura do postmortem sem culpa [07:19]. Engenheiros bem-intencionados erram; a falha real está nos sistemas e processos que deixaram o erro chegar à produção [07:40]. Sem medo de culpa, há segurança psicológica para todos contribuírem com honestidade [07:40]. O livro de SRE do Google resume: não se consertam pessoas, mas se consertam sistemas e processos.

Por isso, a pergunta nunca deve ser quem errou, mas o que no sistema permitiu o erro [08:00]. Foi uma falha na revisão de código, uma lacuna no monitoramento, um processo de deploy arriscado [08:00]? Aí estão as melhorias que evitam a repetição [08:22].

A reflexão final: o último incidente deixou o sistema mais forte, ou a mesma bomba-relógio espera para explodir de novo [08:22]? Cada incidente é uma oportunidade cara de aprendizado, e aproveitá-la separa as equipes que sobrevivem das que constroem sistemas resilientes [08:44].

## Perguntas frequentes

### O que é fadiga de alertas?

É quando a equipe recebe tantos alertas sem importância que passa a ignorá-los, e um alerta crítico se perde no ruído [01:25]. A saída é alertar pelo que afeta o usuário, como latência e taxa de erros.

### O que é um postmortem sem culpa?

É a análise depois do incidente que procura o que no sistema permitiu o erro, em vez de procurar quem errou [08:00].

## Fontes

- [Chapter 14 - Managing Incidents (Site Reliability Engineering)](https://sre.google/sre-book/managing-incidents/): Capítulo do livro de SRE do Google (Andrew Stribblehill, 2017). Sustenta a separação recursiva de responsabilidades num incidente, com os papéis de comando do incidente, trabalho operacional, comunicação e planejamento, que o comandante mantém a visão geral e distribui as responsabilidades, que só a equipe de operações deve mudar o sistema durante o incidente, a passagem de comando explícita e o documento vivo do estado do incidente.
- [Chapter 15 - Postmortem Culture: Learning from Failure (Site Reliability Engineering)](https://sre.google/sre-book/postmortem-culture/): Capítulo do livro de SRE do Google (John Lunney e Sue Lueder, 2017). Sustenta que o postmortem sem culpa foca nas causas que contribuíram para o incidente sem acusar pessoa ou equipe, e a ideia de que não se consertam pessoas, mas se consertam sistemas e processos para apoiar as pessoas a fazer as escolhas certas.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Cloud e confiabilidade](https://mauricio.issei.com.br/temas/cloud-e-confiabilidade)

## Sobre o vídeo

Neste vídeo, você vai aprender como atuar na sustentação de sistemas em produção de maneira profissional, estruturada e alinhada às melhores práticas de mercado, como SRE (Site Reliability Engineering) e ITIL.

O conteúdo é voltado especialmente para desenvolvedores juniores e plenos, mas também é extremamente útil para analistas, tech leads e profissionais que participam de on-call, suporte ou resposta a incidentes.

📌 O que você vai aprender neste vídeo:

Como reagir corretamente a alarmes de monitoração
Como tratar reclamações de usuários de forma técnica e empática
Como identificar rapidamente se o problema é pontual ou generalizado
Como classificar incidentes (SEV1–SEV4) e priorizar ações
Boas práticas de comunicação durante incidentes
Como conduzir troubleshooting sob pressão
Diferença entre workaround, mitigação, hotfix e solução definitiva
Conceitos como blast radius, MTTR, MTTA, SLO e error budget
Importância de runbooks, playbooks e postmortem blameless

🎯 Objetivo do vídeo:
Ajudar times a saírem do modo “apagar incêndio” e evoluírem para uma atuação madura, previsível e confiável em produção — reduzindo impacto no negócio e aumentando a confiança do time.

👨‍💻 Se você tem responsabilidade e possui ambientes críticos em produção
esse vídeo é para você.

#SRE #ProductionSupport #Sustentação #DevOps #IncidentManagement #TI #EngenhariaDeSoftware #Confiabilidade #OnCall

## Transcrição

_Transcrição automática, não revisada._

[0:00] Sabe aquela sensação quando um sistema crítico para, o tempo vira o inimigo? Cada segundo de natividade impacta clientes, receita, reputação. Essa análise aqui não é só sobrepagar incêndios, não. É, na verdade, um guia de sobrevivência e aprendizado, tanto pros times de engenharia quanto pras lideranças de negócio. A ideia é mostrar como transformar o caos de uma queda em produção numa oportunidade para fortalecer o sistema. Essa citação do Santaana é basicamente o pilar do que chamamos de engenharia de confiabilidade de sites ou sre. No nosso mundo, isso significa uma coisa muito clara. O incidente que acontece duas vezes já deixou de ser um bug e virou um problema de processo. O objetivo final nunca é ter zero falhas. Isso é uma utopia. A meta real é garantir que a gente nunca cometa o mesmo erro duas vezes. Então, a gente vai percorrer as seis fases do ciclo de vida de um incidente. Pense nisso como a jornada de uma equipe de resposta, desde o primeiro sinal de fumaça até a reconstrução, garantindo que no final a estrutura toda fique mais

[1:01] forte do que era antes. E tudo começa aqui, não com telefonema, mas com um pulso eletrônico frio e impessoal, um alerta automático que dispara no slack, um pager que vibra no meio da madrugada e pronto, o relógio começa a contar. A calma e a precisão nesses primeiros minutos definem se o incidente vai ser resolvido em instantes ou se vai virar uma crise de horas. Aqui a gente vê o inimigo silencioso da detecção proativa, a fadiga de alerta. Imagina sua equipe receber 300 alertas por dia sobre picos de CPU que se resolvem sozinhos. Inevitavelmente, as pessoas começam a ignorar. E aí que mora o perigo. No meio de todo esse ruído, aquele alerta realmente crítico sobre a falha no gateway de pagamento pode passar totalmente despercebido. A grande lição que a SRE do Google nos ensina é esta: alerte sobre a dor do usuário, não sobre a dor do servidor. Um pico de CPU é um problema do sistema, ok? Mas uma falha na finalização da compra, isso é um

[2:02] problema do negócio. A prioridade tem que ser os alertas que medem a experiência real do cliente, como latência, taxa de erros e saturação dos serviços. OK? O alerta foi confirmado. A primeira ação é dar o nome ao tamanho do problema. A matriz CEV ou nível de severidade é linguagem comum que a linha engenharia, produto e liderança. Um CV1 significa a casa tá pegando fogo e exige uma resposta de todos apostos em menos de 5 minutos 24x7. Já um CEV 4, bom, é um problema menor que pode esperar o próximo ciclo de desenvolvimento. Mas nem sempre o primeiro sinal de fumaça vem dos nossos sistemas. Às vezes ele vem de um ser humano frustrado. O relato de um usuário é um tipo de alarme completamente diferente e muitas vezes ele revela falhas bem sutis que os nossos dashboards, todos verdinhos, jamais conseguiriam detectar. Essa imagem aqui mostra bem a diferença. O monitoramento

[3:03] é proativo, se baseia em dados objetivos, como métricas de latência. Já o relato do usuário é reativo e subjetivo. Ele serve como um lembrate de que mesmo com todos os nossos dashboards no verde, a experiência percebida pelo cliente pode estar completamente quebrada. É isso que a equipe de suporte recebe, uma mensagem vaga, carregada de emoção e que, do ponto de vista técnico, é praticamente inútil. O papel crucial da equipe de sustentação aqui é atuar como um detetive, um tradutor, transformando essa frustração em um relatório de bug que a engenharia possa de fato resolver. E para fazer essa tradução, a gente segue um processo rigoroso. Primeiro, os fatos: o que, quando, onde e quem foi afetado. Em seguida, pedimos os passos exatos para reproduzir o erro, como se fosse uma receita de bolo. E o mais importante, pedimos evidências. Screenshots, vídeos, logs. É isso que transforma um não funciona em um bug report completo,

[4:04] sempre com cuidado de anonimizar qualquer dado pessoal do usuário. Com o incidente confirmado, seja por um alerta ou por um usuário, a próxima pergunta é: Quão grande é o estrago? Entender a escala do impacto é a prioridade número um para a equipe de triagem. O termo raio de explosão ou blast radius vem da engenharia militar e a analogia é perfeita. O problema tá contido em um único usuário ou ele se espalhou para um grupo, uma região inteira, ou, no pior cenário, para toda a base de clientes. A resposta a essa pergunta determina se vamos combater um incêndio com um copo d'água ou se precisamos chamar todos os bombeiros da cidade. Uma das técnicas de diagnóstico mais poderosas que existem é a correlação de eventos. A pergunta a ser feita é: o que mudou no sistema nos últimos minutos ou horas? Um novo deploy, uma alteração de configuração, uma mudança em uma feature flag. Como a gente vê nesta linha do tempo, alinhar o início do incidente com o cronograma de mudanças do sistemas geralmente aponta direto paraa causa raiz. Em um incidente

[5:05] de alta severidade, o caos pode se instalar muito rápido. Dezenas de pessoas em uma chamada, todo mundo falando ao mesmo tempo. A única solução para isso é uma estrutura clara de comando e comunicação. Todos precisam saber exatamente qual é o seu papel e o que se espera de cada um. Frameworks como IT e o modelo SRE do Google definem papéis muito claros. O comandante do incidente não escreve código. Ele ou ela coordena a resposta e protege a equipe de distrações. O líder técnico foca em resolver o problema. O gerente de comunicação atua como a ponte com o resto da empresa e o escriba tem o papel crucial de documentar tudo paraa análise pós-morta. Cada um na sua função, trabalhando em sincronia. A comunicação externa inicial é um passo fundamental para manter a confiança dos stakeholders. A mensagem não precisa conter a solução, mas precisa fazer três coisas: reconhecer o problema, confirmar que estamos investigando e, o mais importante, definir uma expectativa clara paraa próxima atualização. Isso reduz a ansiedade e evita que a equipe

[6:07] de engenharia seja interrompida a cada 5 minutos. Com a situação estabilizada e a comunicação fluindo, o foco total se volta paraa remediação. Mas sob a pressão do relógio, a tentação de tomar atalhos é enorme. O objetivo aqui é escolher a solução certa pro momento certo, evitando que uma ação apressada piore ainda mais a situação. Aqui temos o contraste entre duas filosofias. De um lado, a abordagem estruturada baseada em hipóteses, evidências e colaboração. Do outro, o cowboy coding, o antipadrão onde um engenheiro age sozinho sem revisão, aplicando uma correção diretamente em produção. Pode parecer mais rápido no momento, mas introduz um risco sistêmico gigantesco. É fundamental entender que nem toda solução é uma correção definitiva. Em um incidente grave, a prioridade é restaurar o serviço. Isso pode significar uma mitigação rápida, como reiniciar um servidor para limpar a memória, ou um work around como desabilitar temporariamente uma feature

[7:07] não essencial. A correção da causa raiz, essa virá depois. O importante é entender o tradeoff entre velocidade, risco e eficácia para cada decisão. O serviço está online, os clientes estão felizes, mas o trabalho ainda não terminou. Na verdade, a parte mais importante está apenas começando. O incidente só termina de verdade quando as lições são aprendidas e o sistema se torna mais forte por causa dele. A petra fundamental desse processo de aprendizado é a cultura do postm sem culpa. A premissa é simples, mas poderosa. Engenheiros bem intencionados podem cometer erros, mas a verdadeira falha está nos sistemas e processos que permitiram que esse erro chegasse à produção. Ao remover o medo da culpa, a gente cria um ambiente de segurança psicológica, onde todos podem contribuir honestamente para encontrar as falhas sistêmicas. Isso nos leva a uma questão que define toda a cultura de uma organização de engenharia. Depois que a poeira baixa e o serviço está estável, qual é a pergunta mais importante que

[8:09] devemos fazer? E a resposta é esta: a pergunta nunca deve ser quem errou. A pergunta deve ser o que no nosso sistema permitiu que este erro acontecesse? Foi uma falha na revisão de código, uma lacuna na nossa monitoração, um processo de deploy arriscado. É aí que estão as verdadeiras oportunidades de melhoria que evitam que o mesmo tipo de incidente aconteça novamente. E para encerrar, fica esta reflexão para cada um levar paraa sua equipe. O último incidente que vocês tiveram tornou o sistema mais forte ou a mesma bomba relógio tá apenas esperando para explodir de novo? Cada incidente é uma oportunidade caríssima de aprendizado. Aproveitá-la é o que diferencia equipes que apenas sobrevivem de equipes que constróem sistemas verdadeiramente resilientes e confiáveis.
