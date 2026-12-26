# AWS Glue & Salesforce  Guia de Dados

O vídeo compara três formas de integrar dados do Salesforce com a AWS usando o AWS Glue: o conector nativo, a Bulk API e a integração zero-copy. Mostra quando cada uma se encaixa, como a escolha se liga a uma arquitetura de data mesh e que cuidados tomar com segurança e custo.

Vídeo de Maurício Yokoyama Issei, publicado em 12 de novembro de 2025 (7 min 25 s).
Assistir: https://www.youtube.com/watch?v=_4DuEj9NQ6s

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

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

## Fontes

- [Connecting to Salesforce](https://docs.aws.amazon.com/glue/latest/dg/connecting-to-data-salesforce.html): Guia do usuário do AWS Glue. Sustenta que o Glue se conecta a uma conta do Salesforce e pode usá-lo como origem ou como destino em jobs de ETL.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Salesforce e vendas](https://mauricio.issei.com.br/temas/salesforce-e-vendas), [Cloud e confiabilidade](https://mauricio.issei.com.br/temas/cloud-e-confiabilidade)

## Sobre o vídeo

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

## Transcrição

_Transcrição automática, não revisada._

[0:00] E aí, pessoal? Vamos mergulhar num dos maiores quebra-cabeças do mundo dos dados hoje. Como fazer os seus Force e a AWS conversarem de verdade. O objetivo aqui é ir além do técnico e montar uma estratégia sólida para destravar todo o potencial que existe quando esses dois mundos se unem. Pois é, essa é a pergunta de 1 milhão de dólares, né? Porque na prática, quando os dados mais ricos sobre clientes ficam de um lado e as ferramentas mais potentes de análise ficam do outro, a gente cria um abismo. E nesse abismo as boas ideias e as decisões rápidas simplesmente se perdem. Bom, e para guiar a nossa conversa, esse é o nosso roteiro. A gente vai entender o tamanho do problema, analisar três caminhos principais para resolver, fazer um raio X do conector nativo contra book API, desvendar essa nova abordagem de zero copy e no final amarrar tudo isso com uma visão de data mesh para ajudar a escolher a melhor estratégia. OK? Vamos começar pelo começo. Todo mundo ama soluções SAS como Seos Force. São incríveis, mas elas têm um efeito

[1:00] colateral bem conhecido. Criam silos de dados. Cada sistema vira uma ilha de informação valiosa e o grande desafio é construir pontes entre essas ilhas para ter uma visão completa do negócio. E é exatamente nessa fenda que o AWS Glue se encaixa. Pensa nele como uma super cola do mundo dos dados. Por ser um serviço serverless, ou seja, sem servidor pra gente gerenciar, ele dá a flexibilidade e escala que a gente precisa para construir essa ponte de forma eficiente. Nosso foco é usar o glue para fechar de vez essa lacuna, certo? Na hora de usar o AWS Glue para se conectar com seus force, existem basicamente três grandes avenidas estratégicas que uma equipe de dados pode pegar. Cada uma tem suas vantagens, suas desvantagens, se claro o cenário ideal de uso. Vamos conhecer os competidores. De um lado, temos o conector nativo, que é o caminho mais simples e integrado ao mundo AWS. Depois, a Bowi, que é a ferramenta de força bruta pensada para quem precisa mover montanhas de dados. E por último, a integração Zero COP, que é a abordagem

[2:00] mais moderna e que, sinceramente, muda as regras do jogo. Agora vamos colocar uma lupa em cima dos dois métodos mais estabelecidos, os que trabalham com lotes de dados. De um lado, a simplicidade do conector nativo. Do outro, o poder e o controle total da Bog API. Qual deles se encaixa melhor em cada situação? Olhando essa tabela, a diferença de filosofia fica muito clara. O conector nativo é para quem já vive no ecossistema AWS e quer uma solução plug and play para ETL. Já a BK API é o canivete suíço de quem precisa de controle total sobre grandes volumes de dados interagindo diretamente com sales force. Então a gente chega naquele clássico dilema, facilidade versus controle. Com o conector nativo, tudo é mais simples. A autenticação é gerenciada pela AWS e o foco fica todo transformação dos dados dentro do glue. Já a Book API exige mais código, mais gerenciamento, mas te dá um poder absurdo para otimizar cada detalhe da carga de dados. O processo da BK API 2.0

[3:01] pode parecer intimidador, mas a lógica é bem direta. Primeiro você cria um job, que é como dizer pros seus force, se prepara que lá vem dados. Depois envie os arquivos CSV. Em seguida, fecha o job, que é o sinal de pode começar a processar. E por fim, você busca os resultados para ver o que deu certo e o que deu errado. E quando a gente fala que a boca API para alto volume, não é brincadeira. A versão 2.0 foi construída para aguentar o tranco de até 100 milhões de registros a cada 24 horas. é poder de fogo de verdade para projetos gigantes de migração ou sincronização. Mas olha aqui, tem um detalhe de especialista que faz toda a diferença. Embora a Ball Kpi 2.0 seja mais nova, a versão 1.0 ainda é essencial em alguns casos. Sabe aqueles objetos complexos que vivem dando erro de lock? A Bolk API 1.0 tem um modo serial que processa um lote de cada vez, evitando esses conflitos. É uma carta na manga muito importante. OK. Até agora a gente falou sobre mover dados de um lugar pro outro, mas e se não fosse preciso mover nada?

[4:03] Agora a gente entra num território completamente novo. A integração zero COP não é sobre copiar ou mover, é sobre acessar os dados onde eles estão em tempo real. Isso muda tudo. O conceito por trás disso é simplesmente genial. Em vez de construir pipelines complexos para ficar copiando dados para lá e para cá, a integração Zero COP cria uma ponte virtual. Os dados ficam no seu lugar de origem, mas os sistemas da AWS conseguem enxergá-los e usá-los como se fossem locais. É acesso direto, sem a dor de cabeça da replicação. E os benefícios são enormes. Primeiro, sem duplicação de dados, o que significa menos custo e zero preocupação com dados dessincronizados. Segundo, acesso em tempo real, o que é ouro para qualquer aplicação de IA ou análise de dados. E o mais importante, a segurança e a governança continuam sendo controladas na origem, o que simplifica tudo. Certo? Agora vamos elevar o nível da discussão. A escolha de uma dessas metodologias não é só uma decisão técnica de engenharia,

[5:05] é uma decisão de arquitetura que define como a organização inteira vai lidar com dados, especialmente se o plano é caminhar para uma arquitetura de data mesh. A ideia do data mesh é basicamente descentralizar a gestão de dados. Em vez de um time central que serve a empresa inteira, cada área de negócio, vendas, marketing finanças se torna dona dos seus próprios produtos de dados, tratando-os com o mesmo cuidado que um produto de software. E isso não é só um conceito bonito no papel. O impacto no negócio é real. O Gartner foi a campo e mediu: "Em empresas que adotam data conseguem lançar produtos de dados 40% mais rápido e ainda reduzem em 35% o peso da governança. São números que fazem qualquer silével prestar atenção. E aqui está o ponto de conexão crucial. A forma como os dados do Seos Force são disponibilizados para o resto da empresa é o que vai capacitar ou limitar essas equipes de domínio. A escolha da integração é um dos pilares que sustenta ou derruba uma estratégia de dath. Muito

[6:06] bem, a gente já explorou o terreno, viu as opções e entendeu o impacto estratégico. Agora vamos juntar tudo isso num framework prático para ajudar a tomar a melhor decisão para cada caso. Este quadro aqui é o nosso grande resumo. Se há necessidade a um ETL simples dentro da AWS, o conector nativo resolve. Se o problema é mover um volume absurdo de dados, não tem jeito, é bom KI. Mas se a visão de futuro é ter análises unificadas e em tempo real, o caminho é, sem dúvida, a integração zero copy. E para fechar, três pontos que valem para qualquer uma das escolhas. Primeiro, segurança é inegociável. Use sempre o princípio do menor privilégio. Segundo uma boa notícia, todos os métodos sabem lidar com campos polimórficos do Cells Force, que costumam ser uma dor de cabeça. E por fim, o custo, o modelo do Glu pague pelo uso com a cobrança por DPU hora ou hora de unidade de processamento de dados, que hoje tá em torno de 44 centavos de dólar. E com isso a gente fecha a nossa análise. A pergunta final vai além da

[7:07] tecnologia. Não é sobre qual método é melhor, mas sobre qual estratégia vai destravar mais valor e realmente acelerar o negócio. A escolha certa é um movimento estratégico que pode definir o futuro da sua área de dados.
