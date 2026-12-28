---
id: j-dY_3-l5qc
slug: aws-api-gateway-qual-tipo-de-api-escolher-rest-http-e
status: publicado
temas:
  - cloud-e-confiabilidade
resumo: "O vídeo compara os três tipos de API do Amazon API Gateway: REST, com mais recursos de gerenciamento; HTTP, mais leve e barata; e WebSocket, para comunicação em tempo real nos dois sentidos. A escolha depende do que a aplicação precisa."
fontes:
  - url: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html
    titulo: "Choose between REST APIs and HTTP APIs"
    sustenta: "Documentação da AWS. Sustenta que as APIs HTTP têm menos recursos e preço menor, que chaves de API, validação de requisições e rastreamento com X-Ray existem só nas APIs REST e que a autorização com JWT está marcada como disponível nos dois tipos."
    verificada: true
  - url: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html
    titulo: "Overview of WebSocket APIs in API Gateway"
    sustenta: "Documentação da AWS. Sustenta que a API WebSocket permite comunicação nos dois sentidos e que o backend pode enviar mensagens aos clientes conectados."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-28
youtube:
  titulo: "AWS API GATEWAY: Qual Tipo de API Escolher? (REST, HTTP e WebSocket)"
  publicado_em: 2025-11-23
  duracao: PT6M10S
  descricao: |-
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
  miniatura: https://i.ytimg.com/vi/j-dY_3-l5qc/maxresdefault.jpg
  visualizacoes: 9
  playlists: []
  legenda: automatica
  links_descricao: []
  coletado_em: 2026-11-07T22:16:07Z
---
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
