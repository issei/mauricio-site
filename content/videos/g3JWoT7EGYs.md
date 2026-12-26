---
id: g3JWoT7EGYs
slug: o-seu-site-esta-pronto-para-ia
status: publicado
temas:
  - especificacao-e-desenvolvimento
  - engenharia-agentica
resumo: "O vídeo apresenta a prontidão de agentes, a capacidade de um site ser encontrado, lido e operado por agentes de IA, em quatro dimensões: descoberta, conteúdo, controle de acesso e capacidades. Mostra o ganho do Markdown sobre o HTML, os Content Signals, as Agent Skills e a ferramenta de diagnóstico da Cloudflare."
fontes:
  - url: https://blog.cloudflare.com/agent-readiness/
    titulo: "Introducing the Agent Readiness score. Is your site agent-ready?"
    sustenta: "Post do blog da Cloudflare (17/4/2026). Sustenta as quatro dimensões da nota de prontidão (descoberta com robots.txt, sitemap.xml e cabeçalhos Link; conteúdo com Markdown e negociação de conteúdo; controle de acesso com Content Signals ai-train, ai-input e search; capacidades com Agent Skills, catálogo de APIs, descoberta de OAuth, MCP e WebMCP), a redução de até 80% nos tokens com Markdown em alguns casos, os dados do Cloudflare Radar sobre domínios escolhidos entre os 200 mil mais visitados, sem as categorias em que a prontidão para agentes não importa (78% com robots.txt, 4% com Content Signals, 3,9% com negociação de Markdown), a ferramenta isitagentready.com e os prompts que ela entrega para o agente de código corrigir cada falha."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: O Seu Site Está Pronto para IA?
  publicado_em: 2026-04-26
  duracao: PT6M27S
  descricao: ""
  miniatura: https://i.ytimg.com/vi/g3JWoT7EGYs/maxresdefault.jpg
  visualizacoes: 28
  playlists: []
  legenda: automatica
  links_descricao: []
  coletado_em: 2026-11-07T22:16:07Z
---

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
