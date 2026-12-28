# Data Mesh

O vídeo explica o data mesh: em vez de uma equipe central dona de todos os dados, cada área de negócio cuida dos seus como um produto, com plataforma de autoatendimento e governança federada. A mudança é mais organizacional do que técnica.

Vídeo de Maurício Yokoyama Issei, publicado em 8 de novembro de 2025 (5 min 1 s).
Assistir: https://www.youtube.com/watch?v=yXRNd2aGmuA

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O gargalo da plataforma central

Muitas empresas percebem que a plataforma de dados que parecia ser a solução virou um gargalo que sufoca a inovação [00:14].

O vídeo aponta outro risco: o *vendor lock-in*, a dependência de um único fornecedor [00:37]. Ele cita um estudo em que 77% dos profissionais de tecnologia usam só os três maiores provedores de nuvem [00:28], mas não diz qual é o estudo.

As consequências que ele lista são taxas altas para mover os próprios dados, risco de parada crítica e perda de autonomia [00:46].

## A ideia central

A saída é abandonar o modelo centralizado e tratar os dados como um produto [01:04]. A proposta foi apresentada por Zhamak Dehghani num artigo de 2019.

Em vez de uma equipe central, há várias equipes pequenas e autônomas. Cada uma constrói os próprios produtos de dados e é dona deles [01:22].

No modelo centralizado, uma única equipe tem a posse dos dados. No data mesh, a posse fica com os especialistas de cada área de negócio, que entendem aqueles dados [01:36].

## Os quatro princípios

O vídeo apresenta os quatro princípios [01:52], os mesmos do artigo de 2020 em que Dehghani detalha a arquitetura:

- **Dados como produto** [01:57].
- **Posse orientada a domínio** [02:00].
- **Plataforma de autoatendimento**, para dar autonomia às equipes [02:03].
- **Governança federada**, para manter tudo organizado e seguro [02:07].

## Primeiro a organização

Antes de ser técnica, a mudança é organizacional [02:12]. O vídeo destaca dois papéis:

- **Dono do produto de dados (*data product owner*):** funciona como um gerente de produto e garante que os dados atendam quem vai consumi-los [02:25].
- **Guardião de dados do domínio (*domain data steward*):** zela para que os dados estejam corretos, seguros e em conformidade [02:36].

## Como as equipes se conectam

O fluxo tem três passos [03:18]:

1. A equipe de um domínio produz um produto de dados e o registra na plataforma [03:22].
2. Uma camada de governança central torna esse produto localizável [03:27].
3. Outra equipe solicita o acesso e começa a usar [03:31].

Isso depende de uma plataforma de autoatendimento, com ferramentas de integração, catalogação e análise de dados. Ela é o terreno comum em que os domínios trabalham com autonomia [03:37].

## Os números citados

Segundo o vídeo, a Gartner diz que organizações que adotam data mesh lançam produtos de dados 40% mais rápido e reduzem em 35% os custos de governança [04:04]. O vídeo não indica o relatório, e não localizamos uma publicação aberta da Gartner com esses números.

O vídeo também cita um CEO, para quem os ciclos de geração de insights caem de dias para minutos quando os especialistas do domínio são donos dos dados [02:51].

## A pergunta que fica

Para o vídeo, o data mesh é menos sobre tecnologia e mais sobre mentalidade [04:36]. A questão é se a organização está preparada para tratar os dados como produto [04:44].

## Perguntas frequentes

### O que é data mesh?

É uma abordagem em que equipes pequenas, ligadas às áreas de negócio, são donas dos seus dados e os tratam como produto [01:19].

### Data mesh elimina a governança central?

Não por completo. A governança é federada [02:07], e uma camada central torna os produtos de dados localizáveis [03:27].

## Fontes

- [How to Move Beyond a Monolithic Data Lake to a Distributed Data Mesh](https://martinfowler.com/articles/data-monolith-to-mesh.html): Artigo de Zhamak Dehghani, de 20 de maio de 2019. Sustenta que a proposta do data mesh foi apresentada nesse ano.
- [Data Mesh Principles and Logical Architecture](https://martinfowler.com/articles/data-mesh-principles.html): Artigo de Zhamak Dehghani, de 3 de dezembro de 2020. Sustenta os quatro princípios: posse orientada a domínio, dados como produto, plataforma de autoatendimento e governança federada.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Dados e decisão](https://mauricio.issei.com.br/temas/dados-e-decisao)

## Sobre o vídeo

**Prepare-se para revolucionar sua arquitetura de dados!**

Neste vídeo, exploramos a filosofia do **Data Mesh**, um paradigma que está transformando a maneira como as organizações estruturam e gerenciam seus dados. Descubra como migrar de plataformas de dados tradicionais centralizadas para um modelo distribuído, orientado por domínios, que promove maior **autonomia** e um ritmo mais rápido de **inovação**.

Organizações de todos os tamanhos reconhecem que os dados são um facilitador fundamental para aumentar a inovação e gerar valor. Ao adotar uma mentalidade que fornece **produtos de dados** a partir de equipes especializadas, ao invés de uma plataforma centralizada, você pode se tornar mais ágil e produtivo.

---

### Tópicos Abordados: A Revolução do Data Mesh

#### 1. O Paradigma do Data Mesh
O Data Mesh representa uma mudança de equipes de dados tradicionais, centralizadas, para uma abordagem **distribuída e orientada por domínio**. Em vez de depender de uma única equipe monolítica para gerenciar todas as tarefas de dados, o Data Mesh defende a criação de equipes menores e autônomas alinhadas a domínios de negócios específicos. Este modelo reduz o atrito para o fluxo de informações, garantindo que o produtor seja responsável pelos conjuntos de dados.

**Benefícios Chave:**
*   **Aumento de Autonomia:** As linhas de negócios (LOBs) e unidades organizacionais operam de forma autônoma.
*   **Maior Agilidade:** Organizações que adotam Data Mesh relatam um tempo de lançamento no mercado 40% mais rápido para produtos de dados.
*   **Propriedade Clara:** Os especialistas em domínio são os mais capazes de implementar e operar a solução técnica para processar e produzir o conjunto de dados.

#### 2. Princípios Fundamentais (Os Objetivos de Design)
O design do Data Mesh se baseia em objetivos cruciais:
*   **Dados como Produto:** Cada domínio é responsável por criar, operar, servir e resolver problemas de seus dados de ponta a ponta. A precisão e a responsabilidade dos dados são do proprietário dentro do domínio.
*   **Governança de Dados Federada:** Garante que os dados sejam seguros e precisos, fornecendo descoberta central de dados, emissão de relatórios e auditoria para simplificar a localização dos dados e verificar a conformidade.
*   **Acesso Comum:** Os dados devem ser facilmente consumidos por analistas de dados, cientistas de dados e serviços de analytics (como Amazon Athena, Amazon Redshift e Amazon SageMaker). Os ativos de dados devem ser detectáveis a partir de um **catálogo de dados central**.

#### 3. Implementando o Data Mesh na AWS
Demonstramos como a arquitetura **Lake House** serve como uma base ideal para suportar um Data Mesh, utilizando serviços nativos da AWS:
*   **AWS Glue:** Serviço ETL (Extract, Transform, and Load) totalmente gerenciado e sem servidor, crucial para processar e preparar dados em pipelines de domínio.
*   **AWS Lake Formation:** Usado para implementar a **governança de dados** dentro e entre domínios. Ele define centralmente políticas de segurança, governança e auditoria, além de fornecer controle de acesso uniforme para compartilhamento de dados.
*   **Fluxo Produtor-Consumidor:** O compartilhamento de dados entre domínios (produtores e consumidores, que residem em contas separadas da AWS) é feito de forma segura através de **links de recursos** do Lake Formation, garantindo que os dados não sejam copiados para a conta central e que a propriedade permaneça com o produtor.

#### 4. Estrutura de Equipe (Data Mesh Roles)
O sucesso do Data Mesh depende da estrutura organizacional. Conheça as responsabilidades das funções essenciais para uma equipe Data Mesh:
*   **Data Product Owner:** Gerencia a visão e o roadmap do produto de dados, garantindo que ele entregue valor.
*   **Domain Data Steward:** Atua como guardião dos ativos de dados, garantindo a qualidade, governança e conformidade dentro de seu domínio.
*   **Data Engineer:** Constrói e mantém a infraestrutura, incluindo pipelines e sistemas de armazenamento, assegurando escalabilidade e desempenho.
*   **Data Architect:** Define a arquitetura geral, domínios, schemas e padrões de integração.
*   **Data Analyst/Data Scientist:** Extrai insights e cria modelos baseados nos produtos de dados do domínio.

---

### Recursos Adicionais e Créditos

Este conteúdo é baseado em insights e arquitetura detalhada originalmente descrita no blog da AWS.

**Autores do Artigo Original:** Nivas Shankar, Ian Meyers, Zach Mitchell e Roy Hasson.
**Arquitetura Implementada:** Utilizando AWS Lake Formation e AWS Glue.
**Conceito Data Mesh:** Cunhado por Zhamak Dehghani, da Thoughtworks, em 2019.

---
✅ **Gostou do conteúdo?** Deixe seu like, inscreva-se no canal para mais insights sobre arquitetura de dados e compartilhe com sua equipe!

**#DataMesh #AWS #AWSGlue #LakeFormation #ArquiteturaDeDados #DataAnalytics #GovernançaDeDados #ProdutoDeDados**

## Transcrição

_Transcrição automática, não revisada._

[0:00] Olá, hoje a gente vai falar sobre uma verdadeira mudança de paradigma na arquitetura de dados, um conceito chamado Deiramesh. É uma abordagem que promete libertar as organizações daquelas armadilhas de dados centralizados que tanto atrapalham. Muitas empresas percebem que suas plataformas de dados, que no começo pareciam ser a solução, acabam virando verdadeiros gargalos que sufocam a inovação. Mas sabe, tem um perigo ainda mais sutil escondido aí. Olha só este dado. Um estudo recente mostrou que 77% dos profissionais de tecnologia usam só os três maiores provedores de nuvem. Isso cria uma dependência gigantesca e claro, isso leva a um risco de negócio bem crítico. O nome disso é Vender Locken. É como se a empresa ficasse refém de um único fornecedor. Pense em ter que pagar taxas de saída absurdas para mover os próprios dados, correr o risco de ter uma parada crítica no sistema e, no fim das contas, perdeu autonomia sobre um dos seus ativos mais valiosos. OK? Então, como uma

[1:01] organização consegue se libertar disso? A solução não é só técnica, é uma mudança fundamental de pensamento. É abandonar o modelo centralizado e abraçar uma nova filosofia, o data mesh. A ideia central que surgiu em 2019 é, ao mesmo tempo, simples e muito poderosa. Tratar os dados como um produto. Isso quer dizer que em vez daquela equipe de dados gigante e central, a gente passa a ter várias equipes pequenas e autônomas. Cada uma delas constrói e é dona dos seus próprios produtos de dados. prontinhos para serem usados. Para ficar bem claro, vamos comparar o jeito antigo com o novo. No modelo centralizado, a posse dos dados é de uma única equipe, o que, claro, gera um gargalo. Já com data, a posse é distribuída pros especialistas de cada área de negócio, ou seja, para quem realmente entende daqueles dados. E essa nova abordagem se baseia em quatro princípios essenciais. O primeiro, tratar dados como produto. Segundo, garantir a posse orientada a

[2:03] domínio. Terceiro, oferecer uma plataforma de dados self service para dar autonomia às equipes. E, por último, estabelecer uma governança federada para manter tudo organizado e seguro. E aqui tem um ponto muito importante. O datam, antes de ser uma mudança técnica, é uma mudança organizacional. É preciso repensar a própria estrutura da equipe de dados. Começa a surgir um novo papel, o dono do produto de dados ou deira product o. Ele funciona como um gerente de produto, garantindo que aquele produto de dados realmente atenda as necessidades de quem vai consumir. E junto com ele aparece o guardião de dados do domínio, o domainas steart. Essa pessoa é a responsável por zelar pelos ativos de dados, garantindo que tudo esteja correto, seguro e em conformidade. E o impacto disso é enorme. Como disse o CEO da Intech House, quando os especialistas do domínio são os donos dos dados, os ciclos para gerar insites, ou seja, para

[3:03] extrair valor, caem de dias para minutos. Mas espera aí, com tantas equipes distribuídas e produtos de dados, como é que tudo isso se conecta sem virar um caos? É exatamente aí que a plataforma de tecnologia Selfice entra em jogo. Vamos ver como ela funciona. O fluxo de trabalho é bem mais simples do que parece. Uma equipe de um domínio, por exemplo, produz um produto de dados e registra ele na plataforma. Uma camada de governança central entra em ação para tornar esse produto localizável. A partir daí, outro time que precisa daquela informação só precisa solicitar o acesso para começar a usar. E o que torna tudo isso possível é uma plataforma self service, que tem ferramentas de integração, catalogação e análise de dados. Ela cria basicamente um terreno comum para que todas as equipes dos domínios consigam operar com autonomia. Adotar um data mesh é sem dúvida, uma mudança e tanto, mas a recompensa que vem em forma de velocidade, eficiência e liberdade, ah, ela é transformadora. E não é só teoria,

[4:05] os números comprovam. Segundo Gartner, as organizações que adotam Deir Mesh conseguem lançar produtos de dados 40% mais rápido e ainda reduzem os custos de governança em 35%. é um ganho de agilidade e eficiência impressionante. No fim das contas, a vantagem estratégica é muito clara. Essa abordagem acaba com os gargalos, incentiva a inovação rápida dentro das áreas, aumenta a qualidade dos dados e a responsabilidade sobre eles. E claro, mitiga o vendor lockin, dando autonomia de verdade para as equipes. Então, o ponto crucial é este. O Deiramesh é menos sobre tecnologia e mais sobre uma mudança estratégica de mentalidade. A questão principal não é se a tecnologia funciona, mas sim se a organização está preparada para finalmente tratar os dados como o produto extremamente valioso que eles são. No.
