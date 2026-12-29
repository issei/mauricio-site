# O Futuro do E-commerce: A Nova Arquitetura do Comércio com Agentes de IA

O vídeo apresenta seis protocolos para que agentes de IA comprem em nome das pessoas: MCP, A2A, UCP, AP2, A2UI e AG-UI. Mostra o problema que cada um resolve e como eles se encaixam em camadas.

Vídeo de Maurício Yokoyama Issei, publicado em 13 de abril de 2026 (7 min 17 s).
Assistir: https://www.youtube.com/watch?v=lEF09tB4BXA

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O problema: confiança

O vídeo parte de uma pergunta: se é uma IA que faz a compra, como garantir que ela tem autorização e quem responde se algo der errado [00:22]? Segundo o vídeo, a confiança nos pagamentos de hoje supõe que uma pessoa clicou de propósito num botão [00:40].

A resposta apresentada é uma arquitetura em camadas, em que cada protocolo resolve um problema [06:50].

## Camada 1: dados e diálogo

Antes de comprar, o agente precisa acessar dados e conversar com outros sistemas [01:10]. O vídeo aponta dois protocolos [02:04]:

- **MCP (Model Context Protocol):** criado pela Anthropic, liga o agente a ferramentas e fontes de dados, sem um código de integração para cada uma [01:19].
- **A2A (Agent2Agent):** lançado pelo Google, permite que agentes de sistemas diferentes se encontrem, conversem e deleguem tarefas [01:48].

## Camada 2: a linguagem do comércio

Cada loja on-line pode ter um sistema de checkout diferente, o que cria um gargalo de integração [02:25]. O vídeo apresenta o UCP (Universal Commerce Protocol) como a solução: ele padroniza o fluxo, de encontrar o produto até o pagamento [02:35].

Assim, cada plataforma deixa de precisar de uma integração exclusiva para cada loja, o chamado problema N por N [02:54]. O [blog do Google](https://developers.googleblog.com/under-the-hood-universal-commerce-protocol-ucp/) descreve o mesmo objetivo: um único ponto de integração.

## Camada 3: a prova da autorização

O vídeo lista três perguntas sem resposta nos sistemas atuais: como provar a autorização, como saber que não foi um erro da IA e quem paga se a transação der errado [03:31]. A resposta apresentada é o AP2 (Agent Payments Protocol) [03:45].

Segundo o vídeo, cada passo é assinado de forma criptográfica, do comando inicial ao pagamento, e isso cria uma trilha de auditoria [04:09]. O vídeo compara as credenciais verificáveis a contratos digitais à prova de fraude [04:04]. É uma comparação do vídeo. O [site do protocolo](https://ap2-protocol.org/) fala em prova de intenção que não pode ser negada e em apoio à resolução de disputas.

O vídeo separa os papéis: o UCP define o quê, de quem e por quanto; o AP2 registra quem autorizou, com quais limites e com qual prova [04:22].

## Camada 4: a volta para a pessoa

Para o vídeo, uma mensagem de "pedido confirmado" não basta: o agente precisa de uma forma mais rica de mostrar o resultado [04:49]. Dois protocolos de nomes parecidos cuidam disso [05:42]:

- **A2UI:** define o que aparece na tela, com componentes já aprovados, como formulários e gráficos [05:01].
- **AG-UI:** leva os eventos do agente até o aplicativo em tempo real [05:22].

O vídeo resume com uma imagem: o A2UI é a planta baixa, e o AG-UI é a fiação [05:42]. A [documentação do AG-UI](https://docs.ag-ui.com/introduction) reconhece que os nomes confundem e faz a mesma separação.

## O que ainda está em aberto

O vídeo diz que a questão já não é se essa economia virá, mas quando e onde [06:56]. É uma previsão, e os protocolos ainda mudam. O AP2, por exemplo, está na versão 0.2 e foi doado à FIDO Alliance, segundo o site do protocolo consultado em dezembro de 2026.

## Perguntas frequentes

### Qual é a diferença entre MCP e A2A?

Segundo o vídeo, o MCP liga o agente a ferramentas e dados, e o A2A liga um agente a outro [02:04].

### O UCP faz o pagamento?

No vídeo, o UCP define os detalhes da transação, e o AP2 cuida da confiança: quem autorizou, com quais limites e com qual prova [04:24].

### Preciso dos seis protocolos?

O vídeo não trata disso. Ele diz que cada protocolo resolve um problema específico e se apoia no anterior [06:50].

## Fontes

- [Introducing the Model Context Protocol](https://www.anthropic.com/news/model-context-protocol): Anúncio da Anthropic. Sustenta que o MCP foi criado na empresa e é um padrão aberto para ligar sistemas de IA a fontes de dados.
- [Announcing the Agent2Agent Protocol (A2A)](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/): Anúncio do Google. Sustenta que o A2A foi lançado pelo Google como protocolo aberto, com mais de 50 parceiros.
- [Under the Hood: Universal Commerce Protocol (UCP)](https://developers.googleblog.com/under-the-hood-universal-commerce-protocol-ucp/): Blog do Google para desenvolvedores. Sustenta que o UCP padroniza a jornada de compra, da descoberta à gestão do pedido, e reduz as integrações N x N a um único ponto.
- [Agent Payments Protocol (AP2)](https://ap2-protocol.org/): Site do protocolo. Sustenta as três questões (autorização, autenticidade e responsabilidade), a trilha de auditoria criptográfica e a versão 0.2, com doação à FIDO Alliance.
- [AG-UI Overview](https://docs.ag-ui.com/introduction): Documentação do AG-UI. Sustenta que o A2UI é uma especificação de interface gerada por agentes e que o AG-UI conecta agentes a aplicações por eventos.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Engenharia agêntica](https://mauricio.issei.com.br/temas/engenharia-agentica), [Salesforce e vendas](https://mauricio.issei.com.br/temas/salesforce-e-vendas)

## Sobre o vídeo

Você já imaginou delegar suas compras e negociações para uma Inteligência Artificial, com a certeza de que tudo será feito de forma segura e eficiente? Bem-vindo à Nova Arquitetura do Comércio.

Neste vídeo, mergulhamos nos protocolos que estão construindo a infraestrutura de uma economia inteiramente nova: a Economia de Agentes. Vamos desvendar como sistemas autônomos podem se conectar, colaborar e transacionar sem a necessidade de intervenção humana constante, resolvendo o grande gargalo da confiança digital.

🔍 O que você vai aprender:
MCP (Model Context Protocol): Como os agentes acessam dados e ferramentas de forma segura.

A2A (Agent-to-Agent Protocol): A linguagem que permite a colaboração entre diferentes IAs.

UCP (Universal Commerce Protocol): A padronização que elimina a complexidade das integrações "N-por-N".

AP2 (Agent Payments Protocol): A camada de confiança baseada em credenciais verificáveis e criptografia.

A2UI & AG-UI: Como os agentes apresentam resultados de forma visual e interativa para o usuário final.

📑 Capítulos do vídeo:
00:00 - Introdução: A Era dos Agentes de IA
01:00 - Camada 1: Fundação (Dados e Diálogo)
02:19 - Camada 2: Linguagem Universal do Comércio
03:15 - Camada 3: Segurança e Confiança Criptográfica
04:43 - Camada 4: Interface e Apresentação de Resultados
06:05 - Conclusão: O Impacto na Nova Economia

💡 Por que isso importa?
A transição do comércio tradicional para um modelo baseado em agentes autônomos promete reduzir custos, aumentar a personalização e transformar indústrias inteiras — do varejo à logística e finanças.

Qual indústria você acha que será a primeira a ser totalmente transformada por essa tecnologia? 

#InteligenciaArtificial #IA #AgentesDeIA #FuturoDoComercio #Blockchain #Tecnologia #Ecommerce #NotebookLM #Inovação

## Transcrição

_Transcrição automática, não revisada._

[0:00] Olá, hoje a gente vai mergulhar numa arquitetura que tá sendo criada pro futuro do comércio. Pensa num conjunto de regras, de protocolos que vão permitir que agentes de inteligência artificial façam compras e transações pra gente, só que de forma segura e eficiente. Basicamente, estamos falando da infraestrutura de uma economia inteiramente nova. E tudo começa com essa pergunta, que é a pergunta chave, confiança. Se não é mais uma pessoa, sim uma IA que tá fazendo uma compra, como a gente garante que ela tem autorização, que a transação é legítima e se algo der errado, de quem é a responsabilidade? Então aqui tá o X da questão. Os sistemas de pagamento de hoje simplesmente não funcionam quando um agente autônomo entra em cena. Sabe por quê? Porque toda a estrutura de confiança da internet foi montada pensando que existe uma pessoa ali clicando de propósito num botão. Sem essa premissa, a gente encara uma baita crise de confiança que pode acabar limitando e muito o uso desses agentes de A. OK? Então vamos começar a

[1:02] desvendar isso. Para resolver esse problemão, é preciso construir uma nova arquitetura, camada por camada. E a primeira camada, a fundação de tudo, é o seguinte. Antes de um agente poder comprar qualquer coisa, ele precisa primeiro entender o mundo. Isso significa acessar dados e conversar com outros sistemas. É aqui que entra o model context protocol, o MCP. Ele foi criado pela Antropic e resolve o primeiro grande gargalo. Em vez da gente precisar escrever um código de integração específico para cada API, para cada banco de dados, o MCP permite que o agente descubra e use essas ferramentas automaticamente. Pensa nele como se fosse uma língua universal pros agentes conversarem com os dados. Só que, claro, os agentes não trabalham sozinhos, eles precisam colaborar. É aí que entra o protocolo agents to agents, o A2A que veio do Google. Ele é o padrão que permite que agentes de diferentes sistemas se encontrem, conversem e deleguem tarefas uns pros outros. A ideia é que nenhum agente precisa saber

[2:02] de tudo. Ele só precisa saber com quem falar. Então, para ficar bem claro, o MCP é pro agente se conectar com ferramentas e fontes de dados. Já o A2A é para um agente conversar com outro agente. Juntos, eles formam a camada de comunicação à base da economia dos agentes. Certo? Agora que nossos agentes já conseguem acessar dados e conversar entre si, como eles efetivamente fazem uma compra. Imagina a complexidade de ter que interagir com milhões de lojas online, cada uma com sistema de checkout diferente. É, é um gargalo de integração gigantesco. A solução para isso é o Universal Commerce Protocol ou UCP. Ele serve como uma base, padronizando todo o fluxo de compras, desde encontrar um produto até o pagamento final. Em vez de milhões de conexões personalizadas, o UCP cria uma única linguagem compartilhada pro comércio. Simples assim. O mais interessante aqui é como ele resolve o problema que a gente chama de N por N. Em vez de cada plataforma precisar de uma integração exclusiva

[3:03] para cada loja, o IUCP cria um ponto de integração único. Isso reduz a complexidade e os custos de uma forma absurda, permitindo que o ecossistema todo funcione de maneira integrada. E agora a gente chega no ponto mais crítico do problema. Mesmo com uma linguagem comum pro comércio, como é que a gente pode de fato confiar uma IA a autorização para gastar dinheiro? Essa é a questão de segurança mais importante de todas. Os sistemas de pagamento que a gente conhece hoje simplesmente não tem resposta para isso. Pensa bem, como se prova a autorização para aquela compra específica? Como se garante que não foi um erro, uma alucinação da IA? E por fim, se a transação der errado, quem paga a conta? A resposta é o Agent Payments Protocol ou AP2. Ele foi desenhado especificamente para resolver esses três problemas, funcionando como uma camada de segurança criptográfica por cima do UDP. Ele ancora as transações em provas de intenção que são assim irrefutáveis. A grande sacada aqui

[4:04] são as credenciais verificáveis. Pensa nelas como se fossem contratos digitais à prova de fraude. Cada passo da transação, desde o comando inicial dado ao agente até o pagamento, é assinado criptograficamente. Isso cria um rastro de auditoria que prova matematicamente quem autorizou o quê. Então, o ponto principal é esse: o CP e a AP2 trabalham juntos. O UCP define os detalhes da transação, o que, de quem, por quanto, e o AP2 garante a confiança nessa transação. Quem autorizou, com quais limites e qual é a prova disso. Um é o protocolo de comércio, o outro o protocolo de confiança. Faz todo sentido, né? Bom, com a transação segura e concluída, a última peça do quebra-cabeça é a comunicação de volta com a gente. Uma simples mensagem de texto, tipo pedido confirmado, não é o suficiente. Precisamos de uma forma mais rica, interativa e confiável pro agente apresentar os resultados. É aqui que entra o A2UI ou agent to user interface.

[5:05] Em vez de só gerar um texto simples, o agente pode montar uma interface de usuário completa com cara de aplicativo mesmo, um painel de controle. um formulário, um gráfico de comparação, tudo usando um conjunto de componentes seguros e já pré-aproados. Mas como essa interface chega na nossa tela em tempo real? O AGUI ou Agent User Interaction é o protocolo que cuida disso. Ele funciona como se fossem os canos que transmitem os eventos do agente, tipo as ferramentas que ele usou, os pensamentos intermediários e também os componentes do A2 UI pro aplicativo, permitindo uma experiência dinâmica e instantânea. Para simplificar, o AUI é a planta baixa da interface. Ele define o que deve ser mostrado na tela. Já o AG e o Y é a fiação, a conexão de dados em tempo real. Ele define como essa interface é construída e atualizada ao vivo. Juntos, eles garantem que tudo que o agente faz seja traduzido numa interface visual clara e útil. E quando a gente junta

[6:06] todos esses protocolos, a imagem completa finalmente aparece. Não são só peças soltas, mas sim uma arquitetura coesa em camadas projetada para viabilizar uma nova economia. Uma economia onde os agentes podem realizar tarefas complexas de forma integrada e, o mais importante, segura. E este resumo aqui é perfeito. A gente começa com MCP e A2A na base para comunicação e acesso a dados. Depois o SUP entra com a linguagem universal do comércio. O AP2 adiciona aquela camada criptográfica de confiança que é essencial. E por fim, o A2UI e o AGUI garantem que tudo seja apresentado de forma clara e interativa. Cada protocolo resolve um problema específico, construindo em cima do anterior. Isso tudo nos deixa com uma pergunta para o futuro. Com essa base tecnológica poderosa sendo estabelecida, a questão não é mais se, mas sim quando e onde. Do varejo e logística até finanças e viagens, as implicações são

[7:08] gigantescas. A verdadeira questão é: qual indústria vai sentir esse impacto primeiro?
