---
id: oB7BUFktKBA
slug: agentic-resource-discovery-ard-como-agentes-de-ia-descobrem
status: publicado
temas:
  - engenharia-agentica
resumo: "O vídeo apresenta a especificação Agentic Resource Discovery (ARD), que leva a escolha de ferramentas para uma camada de busca: o catálogo em JSON, os identificadores ligados a domínio, os endpoints de busca, o manifesto de confiança e a federação entre registros."
fontes:
  - url: https://agenticresourcediscovery.org/
    titulo: "Agentic Resource Discovery Specification"
    sustenta: "Página inicial do projeto. Sustenta que a ARD é um protocolo aberto de descoberta, que atua antes da invocação, que não substitui MCP nem A2A, o que é um recurso agêntico e que o grupo de trabalho tem participantes de Microsoft, Google, Hugging Face e GoDaddy, entre outros."
    verificada: true
  - url: https://agenticresourcediscovery.org/spec/
    titulo: "Agentic Resource Discovery: especificação"
    sustenta: "Texto da especificação. Sustenta a regra de conter url ou data, e nunca os dois; o formato urn:air:<publisher>:<name>[:<kind>]; que a chave de um filtro pode ser uma consulta JSONPath; que os tipos de mídia são padrões de fato da comunidade, a caminho do registro formal na IANA; que explore e a listagem de agentes são opcionais; os modos de federação auto, referrals e none; e que explore não é federado."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-28
youtube:
  titulo: "Agentic Resource Discovery (ARD): Como Agentes de IA Descobrem Ferramentas na Web"
  publicado_em: 2026-09-23
  duracao: PT8M37S
  descricao: |-
    Como os modelos de linguagem e agentes autonomos encontram as ferramentas certas para realizar uma tarefa sem sobrecarregar a janela de contexto? Neste vídeo, apresentamos a fundo a **Agentic Resource Discovery Specification (ARD)**, o padrão aberto de descoberta federada para agentes de IA, servidores MCP, Skills, APIs e workflows.

    Entenda a arquitetura por trás do protocolo desenvolvido por um grupo de trabalho com participação de empresas como Google, Microsoft e Hugging Face. Descubra como o ARD resolve o desafio de escala movendo a seleção de ferramentas do contexto do LLM para serviços de busca dedicados.

    ---

    🎯 **O que você vai aprender neste vídeo:**
    * **O Conceito do ARD:** O protocolo que permite a um cliente de IA perguntar *"O que está disponível para esta tarefa?"* e receber recursos compatíveis.
    * **Camada Pré-Invocação:** O ARD atua exclusivamente na descoberta; a execução ocorre pelo protocolo nativo da ferramenta (como MCP ou A2A).
    * **Identificadores URN Ancorados a Domínio:** Padrão de nomes que separa a identidade lógica do recurso de sua localização física de rede.
    * **API REST e Busca Semântica:** Como funcionam os endpoints `POST /search` (busca por linguagem natural) e `POST /explore` (introspecção e estatísticas).
    * **Segurança e Identidade Zero-Trust:** O envelope `trustManifest` para verificação de identidade criptográfica e atestações de conformidade (como SOC2 e GDPR).

    ---

    ⏱️ **Minutagem / Capítulos Sugeridos:**
    * `00:00` - Introdução: O problema de escala na seleção de ferramentas por IA
    * `01:30` - O que é o Agentic Resource Discovery (ARD)?
    * `03:45` - Estrutura e Identificadores URN (`urn:air:...`)
    * `06:10` - Arquitetura da API: Endpoint /search e /explore
    * `08:30` - Segurança, Identidade e Trust Manifest
    * `10:15` - Conclusão e Próximos Passos

    ---

    🔗 **Links e Recursos:**
    * 📄 **Especificação Oficial:** https://agenticresourcediscovery.org/spec
    * 🛠️ **Repositório GitHub:** https://github.com/ards-project/ard-spec
    * 🌐 **Website Oficial:** https://agenticresourcediscovery.org/

    #AgentesDeIA #ArtificialIntelligence #MCP #AgenticResourceDiscovery #AIInfrastructure #OpenSource #TechSpecification
  miniatura: https://i.ytimg.com/vi/oB7BUFktKBA/maxresdefault.jpg
  visualizacoes: 10
  playlists: []
  legenda: automatica
  links_descricao:
    - https://agenticresourcediscovery.org/spec
    - https://github.com/ards-project/ard-spec
    - https://agenticresourcediscovery.org/
  coletado_em: 2026-11-07T22:16:07Z
---
## O problema: contexto não escala

Uma forma comum de dar ferramentas a um modelo de linguagem é colocar a descrição de todas elas na janela de contexto. Segundo o vídeo, isso gasta muitos tokens e falha quando o sistema cresce para milhares de agentes [00:45].

A Agentic Resource Discovery (ARD) leva a descoberta para uma camada de busca dedicada. O modelo não precisa conhecer o catálogo inteiro: ele consulta um índice federado [01:10]. A ARD é um protocolo aberto. O grupo de trabalho tem participantes de Microsoft, Google, Hugging Face e GoDaddy, entre outros.

## O que é um recurso agêntico

Recurso agêntico é qualquer capacidade externa que um cliente de IA possa chamar para realizar uma tarefa: um servidor MCP, um agente A2A, uma API ou um workflow [01:32].

A ARD atua só antes da invocação. Ela não executa nada e não substitui o MCP nem o A2A [01:49]. Depois de encontrado, o recurso é chamado pelo mecanismo nativo dele. O vídeo compara a ARD ao índice de um livro: ele leva até a página, e a leitura vem depois [02:06].

## O catálogo

A base da publicação é um arquivo chamado `ai-catalog.json` [02:22]. O vídeo descreve três partes [02:35]:

- a versão da especificação [02:35];
- o objeto `host`, com os dados de quem opera o catálogo [02:36];
- a lista `entries`, com as entradas do catálogo [02:40].

Cada entrada traz exatamente uma de duas chaves [03:06]:

- **`url`:** entrega por referência. O conteúdo é buscado no endereço indicado [03:13].
- **`data`:** entrega por valor. O conteúdo vem embutido na entrada [03:17].

O tipo de cada recurso é indicado por um tipo de mídia. O do MCP termina em `card+json`, para deixar claro que descreve metadados de descoberta, e não a operação do protocolo [03:28]. O vídeo fala em tipos padrão da IANA. A especificação é mais cautelosa: diz que eles são padrões de fato da comunidade, a caminho do registro formal.

## Identificadores ligados a domínio

O nome de um recurso é uma URN. Segundo o vídeo, ela começa com `urn:air` e segue com o domínio de quem publica, um *namespace* opcional e o nome do agente [04:00]. A versão atual da especificação mudou essa forma: depois do domínio vêm o nome e, opcionalmente, o tipo do recurso (`urn:air:<publisher>:<name>[:<kind>]`).

Ligar o publicador a um domínio real dá unicidade ao nome e apoia a confiança entre redes diferentes [04:22].

Para desenvolvimento local, o vídeo cita os domínios reservados pela RFC 2606: `example.com` para documentação, `.localhost` para testes na própria máquina e `.test` para automações de CI/CD [04:34].

## A interface de busca

O vídeo apresenta três endpoints REST [05:02]. Na especificação, os dois últimos são opcionais:

- **`POST /search`:** descoberta semântica, com pontuação de relevância [05:10].
- **`POST /explore`:** introspecção e métricas agregadas [05:19].
- **`GET /agents`:** navegação determinística, fácil de guardar em cache e útil para portais de desenvolvedores [05:22].

Segundo o vídeo, a busca usa filtros JSON planos e deixa de fora lógica booleana complexa e ordenação personalizada. O motivo é preservar a pontuação de relevância [05:36]. A versão atual da especificação aceita também filtros em JSONPath, que alcançam campos aninhados.

## Segurança e confiança

O manifesto de confiança liga a identidade de descoberta do agente a identidades criptográficas, como DIDs e SPIFFE [06:16]. Ele também pode levar atestados, como SOC 2 ou conformidade com a GDPR [06:31].

Com isso, os dados de conformidade ficam separados dos metadados operacionais [06:38].

## Federação

Na busca, o parâmetro `federation` define como o registro lida com os outros [06:56]. O vídeo cita dois valores, e a especificação prevê ainda `none`:

- **`auto`:** o registro consulta outros nós da rede por conta própria [07:03].
- **`referrals`:** ele devolve indicações de onde mais buscar [07:11].

O `POST /explore` não é federado: responde só pelo registro consultado [07:25]. Para o vídeo, isso evita distorções que surgiriam ao somar dados imperfeitos de vários nós [07:42].

## Perguntas frequentes

### A ARD substitui o MCP?

Não. A ARD só encontra o recurso. A execução continua no mecanismo nativo dele, como o MCP ou o A2A [01:54].

### Uma entrada do catálogo pode ter url e data ao mesmo tempo?

Não. As duas chaves são mutuamente exclusivas, e cada entrada tem exatamente uma delas [03:06].
