---
id: _4DuEj9NQ6s
slug: aws-glue-salesforce-guia-de-dados
status: publicado
temas:
  - salesforce-e-vendas
  - cloud-e-confiabilidade
resumo: "O vídeo compara três formas de integrar dados do Salesforce com a AWS usando o AWS Glue: o conector nativo, a Bulk API e a integração zero-copy. Mostra quando cada uma se encaixa, como a escolha se liga a uma arquitetura de data mesh e que cuidados tomar com segurança e custo."
fontes:
  - url: https://docs.aws.amazon.com/glue/latest/dg/connecting-to-data-salesforce.html
    titulo: "Connecting to Salesforce"
    sustenta: "Guia do usuário do AWS Glue. Sustenta que o Glue se conecta a uma conta do Salesforce e pode usá-lo como origem ou como destino em jobs de ETL."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: AWS Glue & Salesforce  Guia de Dados
  publicado_em: 2025-11-12
  duracao: PT7M25S
  descricao: |-
    AWS GLUE & SALESFORCE: O Guia Definitivo de Integração de Dados (Zero-Copy, Bulk API e Data Mesh)
    Você enfrenta o desafio de integrar dados entre Salesforce e AWS? 🤯
    Neste guia estratégico, resolvemos o problema dos silos de informação e mostramos como o AWS Glue pode ser a ponte perfeita para unificar seus dados, impulsionando análises e decisões de negócio. Se você é Engenheiro de Dados, Arquiteto ou busca destravar o valor total dos seus dados, este vídeo é essencial.
    O que você vai aprender:
    As 3 Metodologias de Integração: Uma análise comparativa detalhada entre o Conector Nativo, a poderosa Bulk API e a inovadora Integração Zero-Copy.
    Zero-Copy em Ação: Descubra como acessar dados em tempo real, eliminando a latência e a necessidade de replicação.
    Estratégia de Data Mesh: Entenda como a escolha da sua metodologia de integração se conecta ao conceito de Data Mesh, tratando seus dados como um produto.
    Framework de Decisão: Um guia prático para escolher a melhor estratégia de integração com base em latência, volume e complexidade dos seus dados.
    Pare de perder tempo com integrações manuais e comece a construir um ecossistema de dados unificado e eficiente.

    #AWSGlue #Salesforce #IntegracaoDeDados #DataMesh #ZeroCopy #BulkAPI #EngenhariaDeDados #ArquiteturaDeDados #CloudComputing
  miniatura: https://i.ytimg.com/vi/_4DuEj9NQ6s/maxresdefault.jpg
  visualizacoes: 11
  playlists: []
  legenda: automatica
  links_descricao: []
  coletado_em: 2026-11-07T22:16:07Z
---
## O problema: dados em ilhas

Quando os dados de clientes ficam no Salesforce e as ferramentas de análise ficam na AWS, boas ideias e decisões rápidas se perdem no caminho [00:21].

Sistemas SaaS como o Salesforce têm um efeito colateral: criam silos de dados. O desafio é ligar esses silos para ter uma visão completa do negócio [00:54].

O AWS Glue entra nesse ponto. É um serviço serverless, sem servidor para a equipe gerenciar, usado para construir essa ligação [01:14]. Segundo a documentação da AWS, o Glue pode usar o Salesforce como origem ou como destino em jobs de ETL (extração, transformação e carga).

## Três caminhos de integração

O vídeo apresenta três estratégias [01:33]:

- **Conector nativo:** o caminho mais simples e integrado à AWS [01:45].
- **Bulk API:** a opção para mover grandes volumes de dados [01:45].
- **Integração zero-copy:** a abordagem mais moderna das três, segundo o vídeo [01:53].

## Conector nativo ou Bulk API

Os dois métodos trabalham com lotes de dados [02:07]. A escolha é entre facilidade e controle [02:36].

Com o conector nativo, a AWS gerencia a autenticação, e o foco fica na transformação dos dados dentro do Glue [02:43]. A Bulk API exige mais código e mais gerenciamento, mas permite otimizar cada detalhe da carga [02:49].

O vídeo descreve o processo da Bulk API 2.0 em quatro passos [02:55]:

1. Criar um job [03:03].
2. Enviar os arquivos CSV [03:03].
3. Fechar o job, o que indica que o processamento pode começar [03:10].
4. Buscar os resultados, para ver o que deu certo e o que deu errado [03:10].

Segundo o vídeo, a versão 2.0 suporta até 100 milhões de registros a cada 24 horas [03:24]. O limite atual pode ser outro: confira a documentação da Salesforce antes de planejar a carga.

A versão 1.0 ainda é útil em alguns casos. Ela tem um modo serial, que processa um lote de cada vez e evita erros de lock em objetos complexos [03:37].

## Integração zero-copy

A integração zero-copy não copia nem move os dados: ela os acessa onde estão, em tempo real [04:05]. Em vez de um pipeline de cópia, cria uma ponte virtual. Os dados ficam na origem, e os sistemas da AWS os usam como se fossem locais [04:12].

O vídeo lista três benefícios [04:35]:

- Não há duplicação, o que reduz custo e evita dados dessincronizados [04:35].
- O acesso é em tempo real, útil para aplicações de IA e para análise de dados [04:42].
- A segurança e a governança continuam controladas na origem [04:49].

## A ligação com data mesh

A escolha do método também é uma decisão de arquitetura, sobretudo para quem planeja adotar data mesh [05:03].

Data mesh descentraliza a gestão de dados. Em vez de um time central, cada área de negócio, como vendas, marketing e finanças, cuida dos próprios produtos de dados [05:15].

O vídeo atribui à Gartner dois números sobre empresas que adotam data mesh: lançam produtos de dados 40% mais rápido e reduzem em 35% o peso da governança [05:28].

A forma como os dados do Salesforce chegam ao resto da empresa pode capacitar ou limitar as equipes de cada área [05:51].

## Como escolher

- **ETL simples dentro da AWS:** conector nativo [06:18].
- **Volume muito grande de dados:** Bulk API [06:18].
- **Análises unificadas e em tempo real:** integração zero-copy [06:26].

Três pontos valem para qualquer escolha [06:33]:

- **Segurança:** use o princípio do menor privilégio [06:40].
- **Campos polimórficos:** segundo o vídeo, todos os métodos lidam com esses campos do Salesforce [06:40].
- **Custo:** o Glue cobra pelo uso, por DPU-hora (hora de unidade de processamento de dados). O vídeo cita cerca de 44 centavos de dólar por DPU-hora [06:53]. O preço pode ter mudado desde a gravação.

Para o vídeo, a pergunta final não é qual método é o melhor, e sim qual estratégia gera mais valor para o negócio [07:07].

## Perguntas frequentes

### Quando a Bulk API 1.0 ainda faz sentido?

Quando objetos complexos geram erros de lock. O modo serial da versão 1.0 processa um lote de cada vez e evita esses conflitos [03:44].

### O que muda com a integração zero-copy?

Os dados não são replicados. Eles ficam na origem, e os sistemas da AWS os acessam em tempo real [04:05].
