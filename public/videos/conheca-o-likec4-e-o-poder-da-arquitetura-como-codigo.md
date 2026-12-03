# Conheça o LikeC4 e o poder da Arquitetura como Código (Architecture-as-Code)

Vídeo de Maurício Yokoyama Issei, publicado em 3 de dezembro de 2026 (5 min 12 s).
Assistir: https://www.youtube.com/watch?v=4wtkWNNTe3g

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
