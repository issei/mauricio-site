# Conheça o LikeC4 e o poder da Arquitetura como Código (Architecture-as-Code)

O vídeo apresenta o LikeC4 e a arquitetura como código: a arquitetura descrita em texto, num modelo único versionado no Git, com visões geradas por predicados. Mostra a DSL em três blocos (specification, model e views), as vantagens para o time (revisão em pull request, diagramas interativos, validação na CI e servidor MCP para agentes de IA) e os comandos para começar.

Vídeo de Maurício Yokoyama Issei, publicado em 3 de dezembro de 2026 (5 min 12 s).
Assistir: https://www.youtube.com/watch?v=4wtkWNNTe3g

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O problema dos diagramas estáticos

Muita gente perde horas arrastando caixas e alinhando setas no Miro ou no Draw.io só para o diagrama ficar apresentável [00:14]. O problema é que esse diagrama estático fica obsoleto assim que o sistema vai para produção [00:23]. O código evolui, e o diagrama vira "uma mentira muito bem desenhada" [00:31].

A proposta da arquitetura como código (*Architecture as Code*) é outra: a arquitetura nasce em texto e vive no Git, junto com o resto do projeto [00:35]. O LikeC4 é a ferramenta que o vídeo apresenta para isso [00:44]. É um projeto de código aberto, com licença MIT, inspirado no C4 Model [00:52].

## Como o LikeC4 funciona

O LikeC4 troca o desenho manual por uma linguagem 100% em texto [00:55]. O fluxo tem três passos [01:02]:

- você escreve o modelo em código [01:04];
- você vê o diagrama gerado na mesma hora [01:06];
- você compartilha a documentação interativa com o time [01:10].

O ponto central é o **modelo único**: em vez de várias telas desenhadas à mão, tudo vive em arquivos com extensão `.c4` ou `.likec4` [01:17]. A sintaxe é limpa e qualquer pessoa que programa consegue ler [01:29].

## A DSL em três blocos

O bloco `specification` define o vocabulário da arquitetura: quais tipos de elemento existem, como ator, sistema e componente [01:35]. É o dicionário do projeto [01:44].

O bloco `model` declara os elementos de fato, a hierarquia entre eles e as relações [01:49]. Elementos aninhados formam a hierarquia, por exemplo um sistema `loja` com os containers `ui`, `api` e `db` dentro dele [01:52]. Uma relação cabe numa linha: `ui -> api` [01:56].

O bloco `views` cria as visões. Elas não são desenhos: são projeções do modelo, filtradas por predicados como `include *` e `exclude` [02:03]. Uma visão pode ter escopo num elemento (`view loja of loja`) ou estender outra visão (`extends`) [02:06].

Como as visões são projeções, uma mudança no modelo chega a todas elas. Se você renomeia um microsserviço, todos os diagramas que mostram esse serviço se atualizam juntos [02:13].

## As quatro vantagens

- **Versionamento no Git**: a mudança de arquitetura passa por revisão de código, em pull requests [02:31].
- **Diagramas interativos e embutíveis**: os diagramas viram mapas navegáveis, que você pode embutir com React ou Web Components [02:39]. No pacote `likec4`, os componentes React vêm de `likec4/react` e do comando `likec4 gen react`; os Web Components saem de `likec4 gen webcomponent` [02:43].
- **Validação na esteira de CI/CD**: o vídeo chama a detecção de desvios de o recurso mais forte [02:48]. A ideia é que a pipeline quebre antes da produção se alguém introduzir uma dependência que o modelo não mapeia [02:59].
- **Suporte nativo a IA**: o LikeC4 tem um servidor do Model Context Protocol (MCP), e agentes como Claude e Cursor consultam a arquitetura direto da fonte [03:10].

Um detalhe sobre a validação: o comando `likec4 validate` confere a sintaxe, a semântica e os desvios de layout do modelo, e com `--max-warnings 0` qualquer aviso quebra o build [02:53]. Ele valida o modelo, não o código-fonte. Para a pipeline barrar uma dependência real que o modelo não declara, é preciso uma regra própria, por exemplo um teste que lê o modelo pela API do LikeC4 e compara com as dependências do código [03:01].

Sobre a IA, a divisão de trabalho é esta: o servidor MCP (pacote `@likec4/mcp`) lê o modelo, busca elementos, mostra dependências, calcula o impacto de remover um elemento e pré-visualiza visões [03:16]. Quem edita os arquivos `.c4` é o agente, e a skill `likec4-dsl` ensina a sintaxe correta a ele [03:21]. Com isso, o agente entende o sistema e não inventa dependências que não existem [03:23].

## Na prática

- **Playground**: para testar sem instalar nada, use o playground no navegador [03:29].
- **Extensão do VS Code**: instale a extensão oficial e ganhe o preview interativo em tempo real, lado a lado com o código [03:34]. A extensão também registra o servidor MCP sozinha [03:38].
- **Servidor local**: rode `npx likec4 start` no terminal; o servidor sobe com hot reload, e o diagrama no navegador se atualiza a cada alteração salva [03:44].
- **Site estático**: rode `npx likec4 build` para exportar toda a arquitetura para um site navegável, pronto para hospedar em qualquer plataforma [03:59].
- **Skills para agentes de IA**: rode `npx skills add https://likec4.dev/` para ensinar a sintaxe e as validações do LikeC4 ao seu assistente de programação [04:15].

## Código e arquitetura unificados

A proposta de valor é que o código e os diagramas sejam a mesma entidade: o que você escreve é o que você vê [04:29]. Chega de caixas desalinhadas e de documentação morta [04:44].

O vídeo fecha com uma pergunta: se a infraestrutura virou código faz anos, por que a arquitetura do software ainda é mantida como um desenho obsoleto [04:56]?

## Perguntas frequentes

### Preciso instalar algo para testar o LikeC4?

Não. O playground roda no navegador [03:29]. Para trabalhar no projeto, use a extensão do VS Code e o comando `npx likec4 start`, que exige Node.js 20 ou superior [03:44].

### O `likec4 validate` detecta quando o código foge da arquitetura?

Não sozinho. Ele valida o modelo; para comparar com o código, a pipeline precisa de uma regra própria [02:53].

### O servidor MCP altera a arquitetura?

Não. O servidor MCP só lê e consulta o modelo. A alteração é feita pelo agente nos arquivos `.c4`, e passa pelo pull request como qualquer código [03:16].

## Fontes

- [LikeC4 | Architecture as Code](https://likec4.dev/): Documentação oficial. Sustenta a definição de arquitetura como código no LikeC4, a integração por plugin do Vite, React e Web Components, o servidor MCP e a licença MIT.
- [likec4/likec4: Visualize, collaborate, and evolve the software architecture with always actual and live diagrams from your code](https://github.com/likec4/likec4): Repositório oficial. Sustenta o LikeC4 como linguagem de modelagem inspirada no C4 Model e no Structurizr DSL, a licença MIT, o comando npx likec4 start e a extensão do VS Code.
- [likec4](https://www.npmjs.com/package/likec4): Pacote npm (versão 1.61.1). Sustenta os comandos likec4 start, likec4 build, likec4 validate (com --max-warnings), likec4 gen react e likec4 gen webcomponent, o subcaminho likec4/react, a API LikeC4.fromWorkspace e a exigência de Node.js 20 ou superior.
- [@likec4/mcp](https://www.npmjs.com/package/@likec4/mcp): Pacote npm do servidor MCP. Sustenta a configuração por npx -y @likec4/mcp e a lista de ferramentas, que só leem e consultam o modelo (search-element, removal-impact, preview-view e outras).

Revisado por Maurício Yokoyama Issei em 3 de dezembro de 2026.

Assuntos: [Especificação e desenvolvimento](https://mauricio.issei.com.br/temas/especificacao-e-desenvolvimento), [Ferramentas de IA](https://mauricio.issei.com.br/temas/ferramentas-de-ia)

## Sobre o vídeo

Cansado de atualizar diagramas no Miro ou Draw.io que ficam obsoletos no dia seguinte? Conheça o LikeC4 e o poder da Arquitetura como Código (Architecture-as-Code)! 🚀

Neste vídeo rápido e direto ao ponto de 5 minutos, você vai entender como transformar a documentação da sua arquitetura de software em código versionável no Git, com diagramas interativos, validação em CI/CD e suporte nativo a ferramentas de IA e servidores MCP.

---

📌 O que você vai ver neste vídeo:
• O fim dos diagramas mortos e o conceito de Arquitetura como Código
• Como funciona a DSL do LikeC4 (Specification, Model e Views)
• Por que um modelo único e unificado elimina inconsistências
• Integração com IA: Model Context Protocol (MCP) e Agent Skills
• Demonstração prática no VS Code com Live Preview e CLI

---

⏱️ Capítulos / Timestamps:
0:00 - O pesadelo dos diagramas estáticos desatualizados
0:45 - O que é o LikeC4 e como funciona a DSL
2:00 - As 4 grandes vantagens: Git, CI/CD, Embed e IA
3:15 - Na prática: VS Code, Live Preview e comandos CLI
4:30 - Conclusão e próximos passos

---

💻 Comandos e Links Úteis:
• Repositório no GitHub: https://github.com/likec4/likec4
• Documentação oficial: https://likec4.dev/
• Playground interativo: https://playground.likec4.dev/
• Rodar localmente: npx likec4 start
• Build estático: npx likec4 build
• Adicionar Skills de IA: npx skills add https://likec4.dev/

---

👍 Se este conteúdo te ajudou, não esqueça de compartilhar com aquele colega desenvolvedor ou arquiteto!

#SoftwareArchitecture #LikeC4 #ArchitectureAsCode #DevOps #Programacao #EngenhariaDeSoftware #VSCode #ModelContextProtocol

## Transcrição

_Transcrição automática, não revisada._

[0:00] Bora direto ao ponto. Bem-vindos a esse Expliner rápido, onde a gente vai unificar de uma vez por todas o seu código com a sua arquitetura de software. Prepare-se porque isso muda totalmente o jogo. O pesadelo dos diagramas. Sabe quando você perde horas arrastando caixinha e tentando alinhar as setinhas no Miro ou no dryo só para deixar tudo esteticamente aceitável? A verdade brutal é a seguinte. Esses diagramas estáticos viram lixo e ficam completamente obsoletos no exato segundo em que são publicados em produção. O seu código evolui, mas o diagrama acaba virando só uma mentira muito bem desenhada. Mas e se a arquitetura nascesse direto do código fonte e vivesse lá dentro do Git com o resto do projeto? É exatamente aqui que entra a arquitetura como código. E hoje o nosso foco é apresentar a solução definitiva para acabar com esse abismo, o Like C4. Conheça o Like C4. Basicamente, o Like C4 joga fora aquele processo de desenho manual e troca tudo por uma linguagem baseada 100% em texto.

[1:02] O fluxo de trabalho é ridículo de simples. Primeiro, você escreve o modelo em código. Segundo, você vê a renderização gráfica gerada na mesma hora. E terceiro, você compartilha essa documentação interativa com o resto da equipe. O grande pulo do gato aqui é que ao invés de usar ferramentas tradicionais cheias de telas, você define um único modelo central. Tudo vive em arquivos unificados com extensão ponto C4 ou ponto like C4. É uma sintaxe super limpa, bem expressiva e que qualquer pessoa que programa consegue ler de cara. Dando uma olhada nessa sintaxe, tudo começa pelo bloco de especificação. É aqui que a gente define o vocabulário da nossa arquitetura. Você simplesmente declara que existem atores, sistemas, componentes. É literalmente o dicionário da base do seu projeto. Logo depois vem o bloco do modelo. Aqui os elementos ganham vida. Você cria a hierarquia e conecta as partes do sistema. Imagina só digitar UI setinha back end em uma linha e bum, a relação tá criada direto no mapa rápido e zero

[2:03] fricção. Por fim, a gente tem as visões, as views, elas não passam de projeções visuais que filtram aquele nosso modelo principal usando predicados. Isso quer dizer que se você mudar o nome de um microsserviço lá no código, todos os diagramas que usam esse serviço vão atualizar sozinhos de uma vez. Fim daquela inconsistência chata. Parte três, as grandes vantagens. Mas por que adotar o like se for no dia a dia? Cara, os benefícios operacionais são absurdos. Para começar, você passa a ter um versionamento real no Git. Suas mudanças arquiteturais sofrem code review através de pool requests. E tem mais, os diagramas deixam de ser imagens mortas e viram mapas interativos que você pode embutir tranquilamente usando React ou web components. Agora, o recurso mais matador de todos, com certeza, é a detecção de desvios. A validação contínua na sua esteira de CD elimina de vez aquele distanciamento entre o código real e o que tá desenhado. Se alguém tentar introduzir uma dependência que não tá mapeada no modelo, o pipeline quebra na hora antes

[3:05] de ir pra produção. É a única fonte de verdade sendo imposta na marra. E claro que não podia faltar o suporte nativo à inteligência artificial. O likes for suporta o moral context protocol, o famoso MCP. Isso permite que agentes como o Claud e o Curser consultem a sua arquitetura direto da fonte. Eles entendem como o sistema funciona e escrevem códigos sem ficar alucinando com dependências que nem existem. Como usar na prática colocando a mão na massa, a experiência de desenvolvimento é fluída demais. É só você instalar a extensão oficial no VS Code e pronto, você já ganha um preview visual totalmente interativo, rodando ali em tempo real, lado a lado, com seu código. Aí você abre o terminal e digita o comando mágico. NPX like C4 Start. Isso sobe em um servidor local com hot reload. Você altera um texto no código e na mesma fração de segundo o diagrama no navegador pisca e já aparece atualizado. Precisa compartilhar o projeto inteiro com a empresa? Fácil. O comando for Build pega toda a sua arquitetura e

[4:06] exporta de forma silenciosa para um site estático maravilhoso e navegável, prontinho para você hospedar em qualquer plataforma. E para fechar o combo de automação com IA, rodando um simples comando de adicionar skills, você ensina as validações e a sintaxe pro seu assistente de programação instantaneamente, integrando ele ao seu fluxo. Código e arquitetura unificados. Para amarrar toda essa imersão, a proposta de valor no fim do dia é clara como água. O like C4 faz com que a sua base de código e os seus diagramas sejam exatamente a mesma entidade. O que você escreve é o que você vê e é exatamente o que tá rodando em produção. Sem surpresas. Chega de perder tempo com caixas desalinhadas e lendo documentação morta, né? Compartilhe esse explainer com a sua liderança técnica e com o pessoal do seu time para colocar todo mundo na mesma página. E eu deixo a seguinte reflexão. Se a nossa infraestrutura já virou código faz anos, por que diabos a arquitetura do nosso software ainda é mantida como um mero desenhozinho obsoleto? Pensa nisso. Um

[5:06] abraço e até a próxima.
