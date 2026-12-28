# AWS API GATEWAY: Qual Tipo de API Escolher? (REST, HTTP e WebSocket)

O vídeo compara os três tipos de API do Amazon API Gateway: REST, com mais recursos de gerenciamento; HTTP, mais leve e barata; e WebSocket, para comunicação em tempo real nos dois sentidos. A escolha depende do que a aplicação precisa.

Vídeo de Maurício Yokoyama Issei, publicado em 23 de novembro de 2025 (6 min 10 s).
Assistir: https://www.youtube.com/watch?v=j-dY_3-l5qc

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## A porta da frente

O API Gateway é a porta de entrada dos serviços na nuvem. Ele recebe as chamadas e cuida de tráfego, autorização e monitoramento [00:49].

Há mais de um tipo de porta. Escolher a errada pode aumentar o custo, reduzir a performance ou deixar de fora uma função essencial [01:09].

## API REST: controle e recursos

É a opção mais tradicional e robusta [01:30]. APIs REST não guardam estado: cada pedido leva toda a informação de que o servidor precisa. O vídeo compara o pedido a um cartão-postal, que conta a história completa sozinho [01:46].

No API Gateway, o vídeo destaca três recursos das APIs REST [02:10]:

- planos de uso por cliente, com chaves de API [02:15];
- rastreamento de cada chamada com o AWS X-Ray [02:19];
- validação dos dados que entram e saem [02:22].

## API HTTP: mais leve e barata

A AWS criou as APIs HTTP como uma versão otimizada das APIs REST. A troca é abrir mão de recursos avançados de gerenciamento em favor de performance e custo menor [02:42].

X-Ray e chaves de API ficam de fora [03:03]. A documentação da AWS confirma as duas ausências e mostra que a validação de requisições, ou seja, dos dados que entram, também só existe nas APIs REST.

O vídeo destaca nas APIs HTTP a autenticação nativa com JWT [03:10]. Na documentação atual, isso não separa os dois tipos: a autorização com JWT aparece como disponível também nas APIs REST.

Segundo o vídeo, as APIs HTTP foram pensadas para funções Lambda e arquiteturas *serverless* [03:21].

## API WebSocket: tempo real

APIs REST e HTTP funcionam no ciclo de pergunta e resposta. A API WebSocket mantém uma conexão aberta, como uma chamada telefônica em que os dois lados podem falar a qualquer momento [03:40].

O API Gateway mantém as conexões. Uma mensagem do cliente aciona o backend, por exemplo uma função Lambda, e o backend pode enviar dados ao cliente sem que ele peça [04:08].

Os exemplos do vídeo são chat, placar esportivo, plataforma de ações, documento editado por várias pessoas e jogo multijogador [04:33].

## Como escolher

O vídeo resume a decisão assim [04:55]:

- **REST:** quando é preciso controle total, planos de uso e monitoramento avançado [05:00].
- **HTTP:** quando o foco é performance com baixo custo, principalmente em arquitetura *serverless* [05:06].
- **WebSocket:** quando a aplicação precisa de comunicação em tempo real nos dois sentidos [05:13].

Não existe a melhor API. O passo mais importante é analisar o que a aplicação precisa em recursos, performance e custo [05:25].

## Perguntas frequentes

### Quando a API HTTP não basta?

Quando a aplicação precisa de recursos que só a REST tem, como chaves de API e rastreamento com X-Ray [03:03].

### Para que serve uma API WebSocket?

Para manter uma conexão aberta em que cliente e servidor enviam dados a qualquer momento, como num chat [03:46].

## Fontes

- [Choose between REST APIs and HTTP APIs](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html): Documentação da AWS. Sustenta que as APIs HTTP têm menos recursos e preço menor, que chaves de API, validação de requisições e rastreamento com X-Ray existem só nas APIs REST e que a autorização com JWT está marcada como disponível nos dois tipos.
- [Overview of WebSocket APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html): Documentação da AWS. Sustenta que a API WebSocket permite comunicação nos dois sentidos e que o backend pode enviar mensagens aos clientes conectados.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Cloud e confiabilidade](https://mauricio.issei.com.br/temas/cloud-e-confiabilidade)

## Sobre o vídeo

Você sabe qual é a melhor "porta de entrada" para sua aplicação na AWS? 🚪
Neste guia prático, desmistificamos o Amazon API Gateway, o serviço essencial que gerencia a comunicação entre suas aplicações e o mundo externo. Se você é Desenvolvedor ou Arquiteto e precisa tomar decisões sobre performance, custo e funcionalidade, este vídeo é para você.
O que você vai aprender:
Os 3 Tipos de API: Uma análise detalhada das APIs REST, HTTP e WebSocket oferecidas pelo API Gateway.
API REST: A opção mais robusta e completa, ideal para quem precisa de controle total e funcionalidades avançadas de gerenciamento.
API HTTP: A alternativa moderna, mais rápida e econômica, otimizada para arquiteturas serverless.
API WebSocket: A escolha certa para aplicações que exigem comunicação bidirecional e interatividade em tempo real (como chats e jogos).
Tabela Comparativa: Um resumo claro das vantagens, desvantagens e casos de uso ideais para cada tipo de API.
Não erre na escolha da sua API! Assista agora e descubra qual tipo de API Gateway melhor se adapta às suas necessidades de performance e custo.

#AWS #APIGateway #APIREST #APIHTTP #APIWebSocket #Serverless #ArquiteturaDeAPIs #DesenvolvimentoDeAPIs #CloudComputing

## Transcrição

_Transcrição automática, não revisada._

[0:00] E aí, pessoal, tudo bem? Para quem tá construindo qualquer coisa na WS, uma das primeiras decisões e uma bem importante é como a minha aplicação vai conversar com o mundo. Hoje a gente vai mergulhar de cabeça no Amazon API Gateway para desvendar as três principais portas de entrada que ele oferece e, claro, ajudar a entender qual delas é a certa para cada tipo de projeto. Olha só o nosso roteiro de hoje, bem direto ao ponto. Primeiro a gente entende o que é o API Gateway. Depois vamos olhar em detalhe cada um dos tipos: REST, HTTP e web socket. E no final a gente junta todas as peças para que a escolha certa fique bem mais fácil. Vamos nessa. Beleza? Então vamos começar pelo começo, né? O que afinal de contas é esse tal de API Gateway e por todo mundo chama ele de porta de entrada? Pensa assim, o API Gateway é exatamente o que o nome diz. É a porta da frente dos seus serviços na nuvem. Ele fica ali na linha de frente recebendo todas as chamadas e gerenciando tudo. Tráfego, autorização,

[1:01] quem pode entrar, quem não pode, monitoramento. Ele é tipo segurança, o recepcionista e o gerente do prédio, tudo num serviço só. E aí é que tá a grande questão dessa nossa análise. O API Gateway não tem um tipo só de porta. Ele oferece várias, cada uma com suas fechaduras e chaves. Escolhi a porta errada. Olha, pode levar a mais custos, uma performance mais lenta ou até a falta de alguma função que era essencial. Então, bora conhecer as opções. Vamos começar com a opção mais tradicional, a mais robusta que a WS oferece. Nessa segunda parte a gente vai explorar as APIs HT. Elas são a escolha para quem precisa, acima de tudo, de controle e de um monte de funcionalidades. API Rest são um padrão da indústria há um bom tempo. A palavra chave aqui é sem estado ou stateless. Isso significa que cada pedido que chega no servidor tem que ter toda a informação que ele precisa para ser entendido. O servidor não guarda memória do pedido anterior, é

[2:03] igualzinho a um cartão postal. Não importa a ordem que eles chegam, cada um conta uma história completa. E aqui que a gente vê o poder delas. As APS Rest no API Gateway são o verdadeiro canivete suíço. Dá para criar planos de uso diferentes para cada cliente com chaves de API. Dá para rastrear cada detalhe de uma chamada com X-ray, validar se os dados que estão chegando ou saindo estão corretos, enfim, é opção para quem precisa de um gerenciamento de API super robusto e detalhado. Agora vamos avançar um pouco no tempo e conhecer a evolução dessa história. As APIs HTTP, que são a alternativa mais leve e rápida. E aqui tá o pulo do gato. A AWS criou as API HTTP com uma missão bem clara, ser uma versão otimizada das API REST. A troca é simples e direta. a gente abre mão de alguns recursos mais avançados de gerenciamento para ganhar em troca uma performance muito melhor e, claro, um custo mais baixo. E essa tabela aqui ilustra essa troca perfeitamente. Repara

[3:05] só, coisas como X-ray e chaves de API que a gente viu na HEST não estão aqui. Por outro lado, asporte nativo para autenticação com JWT, os Jon Web Tokens. Isso simplifica demais a segurança em aplicações modernas. Elas foram pensadas para casar perfeitamente com funções lambda e arquiteturas serverless. OK? Agora vamos virar a chave completamente. Esquece um pouco que a gente viu até aqui. E vamos pra sessão quatro falar de um bicho totalmente diferente, as APIs Web Socket, que nasceram para conversas em tempo real. Ao contrário das API REST e HTTP que funcionam naquele ciclo de pergunta e resposta, as API Web Sockets criam uma conexão que fica aberta o tempo todo. A analogia da chamada telefônica é perfeita. Depois que a ligação é atendida, a conversa flui nos dois sentidos a qualquer momento. E isso é a base para qualquer interação em tempo real. Vamos dar uma olhada nesse diagrama para entender como a mágica

[4:06] acontece. Ali na esquerda temos os clientes se conectando. A API Web Socket gerencia essas conexões mantendo elas vivas. Quando alguém manda uma mensagem, tipo pra rota send message, se pode chamar uma função lâmbida lá no backend, mas o legal vem agora. O backend a qualquer hora pode usar essa mesma conexão para empurrar dados de volta pros clientes sem que eles tenham que pedir. É essa via de mão dupla que define os web sockets. E aí as possibilidades são enormes. Pensa em aplicativos de chat, placá de esporte que se atualizam sozinhos, plataformas de ações, documentos online onde várias pessoas editam ao mesmo tempo, jogos multiplayer. Basicamente qualquer cenóleo onde ficar esperando o cliente pedir uma atualização é simplesmente lento demais. &gt;&gt; Muito bem. Com as três opções na mesa, a gente chega na parte final, como fazer a escolha certa para cada situação. Essa tabela aqui é basicamente o nosso guia de bolso. Precisa de controle total, planos de uso, monitoramento avançado. A resposta é API Rest. O foco é

[5:09] performance máxima com baixo custo, principalmente em arquitetura serverless. Vai de API HTTP. Agora, se a aplicação precisa de comunicação instantânea em tempo real, com dados indo e vindo, aí não tem nem o que pensar, é a PI Web Socket. Então, no final das contas, a grande lição é esta: Não existe uma API que seja a melhor. O que existe é a ferramenta certa pro trabalho certo. O passo mais importante é sempre analisar o que a aplicação realmente precisa em termos de recursos, de performance e, claro, de custo. A partir daí, a escolha fica muito mais clara e pra gente fechar, fica uma reflexão pro futuro. O mundo tá cada vez mais conectado e a necessidade de informação em tempo real só cresce. Como será que essa tendência vai continuar moldando as arquiteturas de software e o equilíbrio entre esses diferentes tipos de APIs? É uma pergunta que vai definir a próxima geração de aplicações que a gente vai construir.
