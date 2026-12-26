# O Seu Site Está Pronto para IA?

O vídeo apresenta a prontidão de agentes, a capacidade de um site ser encontrado, lido e operado por agentes de IA, em quatro dimensões: descoberta, conteúdo, controle de acesso e capacidades. Mostra o ganho do Markdown sobre o HTML, os Content Signals, as Agent Skills e a ferramenta de diagnóstico da Cloudflare.

Vídeo de Maurício Yokoyama Issei, publicado em 26 de abril de 2026 (6 min 27 s).
Assistir: https://www.youtube.com/watch?v=g3JWoT7EGYs

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## A web lida por agentes

A web passou por duas fases: foi lida por pessoas e depois por mecanismos de busca. Agora começa a ser lida e operada por agentes de inteligência artificial [00:00].

O roteiro do vídeo explora o que um site precisa para conversar com a IA, passa pelas dimensões da prontidão de agentes e termina com um jeito de testar o próprio site [00:20].

A pergunta é se um site está preparado para essa nova geração de visitantes. A forma de consumir informação muda rápido, e, segundo o vídeo, quem não se prepara pode ficar para trás [00:54]. Os agentes de IA são os novos visitantes de um site, e para recebê-los é preciso falar a língua deles [01:03].

A prontidão de agentes se divide em quatro dimensões, que definem se um site está otimizado para a era da IA [01:24]. No post da Cloudflare, elas são descoberta, conteúdo, controle de acesso e capacidades.

## Descoberta

Antes de fazer qualquer coisa útil, o agente precisa encontrar o site e entender sua estrutura, como um visitante que precisa de um mapa [01:24]. As ferramentas são conhecidas, com uma mentalidade nova [01:44]:

- O `robots.txt` serve para guiar, não só para proibir [01:44].
- O `sitemap.xml` continua sendo o mapa detalhado [01:44].
- Os cabeçalhos `Link` avisam sobre links importantes na resposta do servidor, sem obrigar o agente a ler a página inteira [01:44].

## Conteúdo

Com o mapa na mão, o agente precisa ler o conteúdo de forma eficiente e saber o que pode fazer com ele [02:06].

Para uma máquina, o HTML é poluído, como um livro em que cada palavra tem fonte, cor e tamanho diferentes. O Markdown é o conteúdo puro, e a leitura fica mais rápida e barata [02:28]. Segundo o vídeo, a redução chega a 80% dos tokens [02:50]. O post da Cloudflare fala em até 80% em alguns casos. Com menos tokens, o conteúdo cabe melhor na janela de contexto do modelo [02:50].

## Controle de acesso

Os Content Signals ampliam o "pode e não pode" do `robots.txt`: dizem como a IA pode usar o conteúdo [03:07]. São três permissões [03:11]:

- `ai-train`: se o conteúdo pode treinar modelos futuros [03:11].
- `ai-input`: se pode ser usado em tempo real para responder uma pergunta [03:28].
- `search`: a permissão de busca, sem incluir os resumos gerados por IA [03:33].

## Capacidades

A última dimensão, a das capacidades, sai da leitura passiva. A pergunta passa a ser como o agente interage com o site e faz tarefas sozinho [03:33].

As Agent Skills são kits de funcionalidades que o site oferece. Em vez de adivinhar, o agente recebe um manual estruturado: para fazer a tarefa X, siga estes passos e use estas ferramentas [03:54].

O modelo usa divulgação progressiva. O agente lê primeiro um menu de habilidades, depois as instruções da que parece útil e, só se precisar, baixa as ferramentas extras. Isso economiza contexto [04:14].

Segundo o vídeo, outros padrões surgem para o agente descobrir as APIs do site, autenticar com segurança e usar funções de uma aplicação web direto no navegador [04:36]. O post da Cloudflare cita o catálogo de APIs, a descoberta de OAuth, o MCP e o WebMCP.

## Como medir a prontidão

Os dados do Cloudflare Radar mostram que a maioria dos sites tem o básico, como o `robots.txt`, mas a adoção dos padrões para IA é baixa [05:12]. No post, 78% dos domínios analisados têm `robots.txt`, 4% declaram Content Signals e 3,9% aceitam a negociação de Markdown. Para o vídeo, isso é uma oportunidade de sair na frente [05:19].

A Cloudflare oferece um diagnóstico em isitagentready.com: basta informar a URL para receber a nota de prontidão [05:39]. A ferramenta aponta o que melhorar e entrega os prompts para um agente de código fazer as correções [05:39].

A transição já começou. A questão não é se a mudança vai acontecer, mas como cada site vai se adaptar para participar dela [06:00].

## Perguntas frequentes

### Por que servir Markdown para agentes de IA?

Porque o Markdown tem só o conteúdo, sem a marcação visual do HTML. O agente gasta menos tokens, responde mais rápido e o texto cabe melhor na janela de contexto [02:50].

### O que são os Content Signals?

São uma evolução do `robots.txt` (segundo o post da Cloudflare, declaradas nesse mesmo arquivo) que diz como a IA pode usar o conteúdo: para treinar modelos (`ai-train`), para responder em tempo real (`ai-input`) e para busca (`search`) [03:11].

## Fontes

- [Introducing the Agent Readiness score. Is your site agent-ready?](https://blog.cloudflare.com/agent-readiness/): Post do blog da Cloudflare (17/4/2026). Sustenta as quatro dimensões da nota de prontidão (descoberta com robots.txt, sitemap.xml e cabeçalhos Link; conteúdo com Markdown e negociação de conteúdo; controle de acesso com Content Signals ai-train, ai-input e search; capacidades com Agent Skills, catálogo de APIs, descoberta de OAuth, MCP e WebMCP), a redução de até 80% nos tokens com Markdown em alguns casos, os dados do Cloudflare Radar sobre domínios escolhidos entre os 200 mil mais visitados, sem as categorias em que a prontidão para agentes não importa (78% com robots.txt, 4% com Content Signals, 3,9% com negociação de Markdown), a ferramenta isitagentready.com e os prompts que ela entrega para o agente de código corrigir cada falha.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Especificação e desenvolvimento](https://mauricio.issei.com.br/temas/especificacao-e-desenvolvimento), [Engenharia agêntica](https://mauricio.issei.com.br/temas/engenharia-agentica)

## Sobre o vídeo

Sem descrição.

## Transcrição

_Transcrição automática, não revisada._

[0:00] a gente tá vendo a web passar por uma transformação assim fundamental. Ela já evoluiu, né, de ser lida por nós humanos para ser lida por mecanismos de busca. E agora, bom, agora ela tá evoluindo de novo para ser lida e mais do que isso, operada por agentes de inteligência artificial. Vamos mergulhar no que isso realmente significa para todo mundo que tem um site e como a gente pode se preparar para essa nova era. Então, o nosso roteiro é o seguinte, a gente vai explorar o que um site precisa para, digamos, conversar com a IA. Vamos passar pelas quatro dimensões essenciais da chamada prontidão de agentes, desde o básico, como se encontrado até as capacidades mais avançados. E no final vamos ver como dá para testar e otimizar a própria presença online para esse futuro que já tá aí. A pergunta que fica no ar hoje é exatamente esta: um site está preparado para conversar com essa nova geração de Yas? Porque a forma como a informação é consumida tá mudando e mudando rápido e não estar pronto para isso pode significar ficar para trás. Essa citação aqui, ela resume

[1:01] perfeitamente o momento que a gente tá vivendo. Não é uma mudança opcional, sabe? É a próxima evolução lógica da internet. Pensa assim: "Os agentes de IA são os novos visitantes de um site e para recebê-los bem é preciso aprender a falar língua deles." Para organizar essa conversa, vamos usar um conceito chave, a prontidão de agentes. Ele é dividido em quatro dimensões principais que basicamente definem se um site está ou não otimizado pra era da IA. Vamos começar com a primeira. Vamos começar pelo começo, pelo básico do básico. Antes de uma IA poder fazer qualquer coisa útil, ela precisa primeiro encontrar e entender a estrutura de um site. É como se fosse um visitante chegando num lugar novo. Ele precisa de um mapa para não se perder, certo? A lógica é a mesma. Então, o segredo aqui é usar ferramentas que a gente já conhece, mas com uma nova mentalidade. O robox.txt, por exemplo, agora serve para guiar, não só para proibir. O sitemap.xml XML continua sendo aquele mapa super detalhado. E os link headers, ah, eles são como atalhos. Em vez de a

[2:03] ter que ler a página inteira para achar um link importante, o servidor já avisa sobre ele no cabeçalho. Isso economiza um tempo e um processamento absurdos. Beleza? O agente já encontrou o site, já tá com o mapa na mão e agora? Bom, agora ele precisa ler e entender o conteúdo de forma eficiente e tão importante quanto ele precisa saber exatamente o que tem permissão para fazer com aquela informação. É aqui que entra a nossa segunda dimensão, conteúdo e acesso. E essa comparação aqui, olha, ela é fantástica para ilustrar o ponto. Para uma máquina, o HTML é poluído. É como tentar ler um livro onde cada palavra tem uma fonte, uma cor, um tamanho diferente. Já o Markdown é o oposto, ele é direto ao ponto, é o conteúdo puro. Isso torna a leitura pelo agente muito, mas muito mais rápida e barata. E o impacto disso é gigantesco. Dá uma olhada nesse número. Uma redução de até 80% nos tokens. Isso não é pouca coisa, não. Na prática, significa que as interações com a IA ficam mais rápidas, mais baratas e com muito mais chances de darem certo, porque o conteúdo cabe mais

[3:03] facilmente na janela de contexto limitada que esses modelos de linguagem t. Agora vamos falar de controle de acesso. Os content signals são uma evolução daquele pode e não pode do robots.ttxt. É um jeito de dar permissões bem mais detalhadas, de dizer como o conteúdo pode ser usado por uma inteligência artificial. E aqui estão as três permissões principais. Com o White Train. O dono do site decide se o conteúdo pode ou não alimentar futuros modelos de IA. com a input, se ele pode ser usado em tempo real para responder uma pergunta, por exemplo. E o search é aquela permissão clássica de busca, mas com detalhe, excluindo os resumos gerados por IA. É o nível de controle que a gente nunca teve antes. Certo? Agora vamos pra terceira e mais avançada dimensão, as capacidades. Aqui a gente supera a fase da leitura passiva. A questão agora é outra. Como um agente pode interagir ativamente com um site? Como ele pode realizar tarefas de forma autônoma? As agent skills ou habilidades de agente funcionam como kits de

[4:04] funcionalidades que um site oferece. Em vez de a Ia ter que adivinhar como fazer algo, o próprio site entrega um manual de instruções estruturado, dizendo: "Olha, para fazer a tarefa X, siga esses passos aqui e use essas ferramentas". E a genialidade disso tá na eficiência, nesse modelo de divulgação progressiva, o agente não carrega tudo de uma vez. Primeiro, ele olha um menu de habilidades. Se uma delas parece útil, aí sim ele lê as instruções e só se for realmente necessário, ele baixa as ferramentas extras. Isso economiza contexto e torna interação muito mais ágil. E as agent skills são a só o começo, viu? Já estão surgindo vários outros padrões para que um agente consiga, por exemplo, descobrir todas as APIs de um site ou se autenticar de forma segura ou até usar as funcionalidades de uma aplicação web direto do navegador. Objetivo de tudo isso é o mesmo, tornar a interação entre o agente e o site a mais fluida e autônoma possível. OK? Depois de

[5:04] explorar todas essas dimensões, a pergunta óbvia é: tá? Mas como saber o nível de prontidão do meu próprio site? E o que eu faço com essa informação? Os dados da Cloud Flare Hadar mostram um cenário bem claro. A grande maioria dos sites tem o básico como o robots.txt. Mas quando a gente olha pros padrões específicos para IA, como os content signals ou a negociação de Markdown, a adoção é baixíssima. Mas olha, isso não é um problema. Isso é uma oportunidade gigantesca de se destacar e sair na frente como um dos pioneiros. E para ajudar a aproveitar essa oportunidade, existe uma ferramenta super direta. É só acessar easyentready.com, colocar URL de qualquer site e pronto. Dá para ter uma pontuação de prontidão na hora. E o melhor de tudo não é só o diagnóstico. A ferramenta aponta exatamente o que precisa ser melhorado e ainda por cima fornece os prompts, ou seja, as instruções exatas que podem ser dadas a um agente de IA de codificação para ele mesmo implementar as correções.

[6:04] É muito prático. A verdade é que a web tá mudando, quer a gente esteja pronto ou não. A transição para uma web que interage de forma inteligente com agentes de IA já começou. Então, a questão final não é se essa mudança vai acontecer, mas como cada presença digital vai se adaptar para participativamente dela. A hora de começar é agora.
