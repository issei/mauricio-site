# Prompts e Notebooks

O vídeo mostra como sair de conversas soltas com a IA e montar um fluxo reutilizável no Microsoft Copilot: a estrutura de um bom prompt, o uso do Copilot Notebook, o refinamento em etapas, os prompts salvos e os relatórios para executivos.

Vídeo de Maurício Yokoyama Issei, publicado em 4 de maio de 2026 (7 min 22 s).
Assistir: https://www.youtube.com/watch?v=QtjIEo0xe6g

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## A estrutura do prompt

Para a IA entregar um bom trabalho, primeiro é preciso dominar a estrutura do comando [00:58]. O vídeo usa o modelo da Microsoft, com quatro partes [01:08]:

- **Objetivo:** o que se quer alcançar [01:12].
- **Contexto:** o cenário e quem vai ler [01:15].
- **Expectativas:** o formato e o tom [01:19].
- **Fonte:** quais arquivos, transcrições ou planilhas o Copilot deve usar [01:26].

Para o vídeo, limitar a fonte corta as alucinações pela raiz [01:28]. A Microsoft é mais cautelosa: avisa que as respostas podem conter erros e recomenda revisá-las.

O contraste aparece no exemplo: em vez de um comando genérico, pedir um resumo de um parágrafo para a equipe de liderança, só com as notas anexadas e em tom formal [01:42].

## O Copilot Notebook

O vídeo compara os limites: cerca de 2.000 caracteres no chat normal e 18.000 no notebook [02:18]. Esses números não aparecem nas páginas da Microsoft citadas aqui; confira o limite da sua versão. O produto também mudou de nome: agora se chama Copilot Workspaces, e as telas podem ser diferentes.

O notebook é descrito em três colunas [02:42]:

- à esquerda, o conteúdo e as instruções fixas [02:48];
- no centro, os insights e os arquivos de referência [02:50];
- à direita, o chat [02:54].

Assim, os documentos de apoio ficam visíveis enquanto a conversa acontece, sem trocar de aba [02:56].

## Refinar em etapas

A lógica lembra o site W3Schools: muda-se a instrução de um lado e vê-se o resultado do outro [03:14]. Se a resposta não ficou boa, a pessoa edita o prompt com uma restrição, outro formato ou outro tom [03:28].

Em vez de resolver tudo num chat só, o vídeo divide a tarefa em estágios [03:53]:

1. um brainstorming amplo [03:59];
2. um primeiro rascunho [04:01];
3. um resumo executivo [04:05];
4. uma página para os refinamentos finais [04:08].

## Salvar os prompts que funcionam

O passo a passo do vídeo é curto [04:23]:

1. Depois de uma boa resposta, passar o mouse sobre o prompt [04:29].
2. Localizar o ícone de marcador de página [04:36].
3. Clicar em guardar a linha de comandos [04:41].
4. Trocar o título por algo descritivo, como "resumo diário de e-mail e ações" [04:50].

Os prompts ficam na galeria do Copilot, ao lado dos sugeridos pela Microsoft. O ganho é não digitar instruções longas todos os dias [05:06].

## Relatórios para executivos

A primeira instrução define o resultado. O vídeo recomenda avisar, no topo do notebook, que quem vai ler é uma equipe executiva ocupada e dizer qual é o objetivo de negócio [05:46].

Os usos citados são [06:15]:

- salas de guerra de projetos, com o notebook ligado a sites do SharePoint [06:21];
- relatórios recorrentes, com dados novos em prompts já salvos [06:34];
- mapas mentais a partir de transcrições longas [06:40].

## Perguntas frequentes

### Quais são as quatro partes de um bom prompt?

Objetivo, contexto, expectativas e fonte [01:11].

### Por que dar um nome descritivo ao prompt salvo?

Para encontrá-lo depressa no futuro e reutilizá-lo [04:54].

## Fontes

- [Get started writing prompts in Microsoft Copilot](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-writing-prompts-in-microsoft-365-copilot): Suporte da Microsoft. Sustenta as quatro partes de um prompt (objetivo, contexto, fonte e expectativas), que só o objetivo é obrigatório e que as respostas podem conter erros e devem ser revisadas.
- [Get started with Microsoft Copilot Notebooks](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-microsoft-365-copilot-notebooks): Suporte da Microsoft. Sustenta que o Copilot Notebooks passou a se chamar Copilot Workspaces, que reúne arquivos, páginas, notas de reunião e links num só lugar e que aceita sites como referência.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Especificação e desenvolvimento](https://mauricio.issei.com.br/temas/especificacao-e-desenvolvimento)

## Sobre o vídeo

Sem descrição.

## Transcrição

_Transcrição automática, não revisada._

[0:00] Sabe aquelas conversas meio caóticas que às vezes acontecem com a inteligência artificial? Transformar isso em fluxos de trabalho estruturados e totalmente reutilizáveis é o grande pulo do gato para criar relatórios profissionais de verdade. Esta nossa masterclass vai mostrar exatamente como sair daquelas interações soltas e isoladas com a IA para construir uma aplicação robusta com qualidade executiva. É o fim daquele medo da tela em branco. A ideia aqui é iniciar um processo contínuo de produtividade totalmente moldado pelas informações e dados reais das empresas. Passando rapidinho pela nossa agenda de hoje, vamos começar com a arte do prompt perfeito, seguido por Dominando Copilot Notebook. Depois vamos para iteração e refinamento contínuos, como salvar e organizar prontes. E para fechar o nosso guia, relatórios executivos precisos. Então vamos lá. Sessão um, arte do prompt perfeito. Construído à base para resultados precisos de IA. Paraa a inteligência artificial entregar um trabalho incrível. Primeiro, a gente

[1:01] precisa dominar a estrutura do comando. O Microsoft Copilot Prompt Framework mostra exatamente a anatomia de uma instrução eficaz. O segredo aqui é que promptes de sucesso combinam quatro coisas essenciais. Primeiro, o objetivo, o que se quer alcançar. Segundo, o contexto. Qual é o cenário e quem vai ler. Terceiro, as expectativas. Qual deve ser o formato e o tom? Tipo, é uma lista em tópicos ou um e-mail super formal. E por fim, o mais importante de todos, a fonte. Limitar exatamente quais arquivos, transcrições ou planilhas o cilopilot deve usar é o que corta pela raiz as temidas alucinações da IA e evita aquelas respostas genéricas que não servem para nada. Dá só uma olhada nesse contraste, é uma diferença gritante. Na esquerda temos um comando fraco e super genérico. Na direita a mágica acontece quando se aplica a estrutura correta. Ao pedir um resumo de um único parágrafo focado na equipe de liderança, usando apenas as notas anexadas e com um tom formal, a qualidade da resposta muda da água para o vinho. É literalmente a diferença

[2:03] entre receber um texto qualquer e um relatório pronto pra mesa da diretoria. Seguindo em frente, sessão dois, dominando o Copilot Notebook, o espaço de trabalho de IA persistente definitivo. Bom, o verdadeiro salto de produtividade começa com uma mudança brutal de capacidade técnica. No chat normal do Copilot, a gente tem um limite ali de uns 2000 caracteres, mas nos Copilots, esse limite salta para impressionantes 18.000 caracteres. Isso é espaço de sobra para colar documentos imensos, dar um baita contexto e garantir que a IA tenha absolutamente toda a base necessária para executar tarefas complexas sem perder o fio da meada. E para lidar com esse volume gigante de informações, o notebook funciona como um laboratório visual incrível, muito bem estruturado em três colunas. Fica assim o conteúdo e as instruções fixas na esquerda, os insightes e arquivos de referência no centro e o chat rolando solto na direita. Esse design lado a lado é um divisor de águas. Ele acaba com aquela história de ficar trocando de aba o tempo todo, já que os documentos de

[3:03] apoio ficam sempre ali visíveis, enquanto a conversa com a IA acontece em tempo real. Agora vamos para a sessão três. Iteração e refinamento contínuos, transformando ideias em documentos impecáveis. Para quem já estudou básico de programação em algum momento, a metáfora do site W3 Schools é perfeita. Lá a gente ajusta o código de um lado e o resultado aparece na hora do outro. O Copilot Notebook tem exatamente a mesma pegada. Um pronto inicial gera uma resposta na direita. Se não ficou 100%, é só voltar na coluna da esquerda e editar a instrução. Adicionar uma restrição, mudar o formato, exigir outro tom. Essa é a melhor técnica para lapidar um prompt e torná-lo super eficaz. A edição acontece de forma instantânea, criando um processo interativo e absurdamente ágil. E para garantir um resultado de alto nível, a organização do fluxo de trabalho é fundamental. Em vez de jogar tudo em um chat só e cruzar os dedos, a melhor abordagem é dividir a tarefa em estágios bem definidos. Começamos com um brainstorming mais amplo, daí partimos

[4:03] para um rascunho versão um. Com isso em mãos, a gente refina até chegar a um resumo executivo, finalizando em uma página dedicada só aos refinamentos finais. Cada etapa atende a um propósito claro, mantendo a IA na linha e o projeto muito bem amarrado. Sessão quatro, como salvar e organizar promptes, criando uma base de conhecimento reutilizável. Prestar bastante atenção neste passo a passo é o que vai garantir produtividade em escala de verdade. Primeiro, depois de executar um comando com sucesso e receber aquela resposta redondinha, basta passar o mouse sobre o prompt. Segundo, um pequeno ícone de marcador de página vai aparecer ali na interface. Terceiro, é só clicar em guardar linha de comandos, uma ação rápida que manda-se instrução direto pra área de solicitações salvas. E aqui vai o quarto passo, que é a dica de ouro. Nunca deixe nomes genéricos. Editar o título imediatamente para algo bem descritivo, como resumo diário de e-mail e ações, garante que a gente encontre isso num piscar de olhos no futuro, transformando Prompt numa

[5:04] ferramenta super útil. E toda essa organização central fica concentrada na galeria de promptes do Copilot. Acessando a guia seus promptes, a gente começa a construir uma biblioteca particularmente personalizada. O grande benefício aqui é eliminar aquela tarefa monótona de digitar instruções gigantes todos os dias. Além disso, dá para misturar essa coleção própria com os prompts universais, aqueles sugeridos pela própria Microsoft. Manter essa rotina de organização garante que os melhores fluxos de trabalho virem ativos reutilizáveis pro dia a dia. Chegando na nossa última etapa, sessão cinco, relatórios executivos precisos, gerando valor de negócios de alto nível. A primeira instrução de todas é o que vai definir o sucesso do projeto. Colocar uma mensagem bem clara logo no topo do notebook, avisando a IA que quem vai ler é uma equipe executiva super ocupada e sem tempo, é a jogada mestre para quem busca relatórios concisos e precisos. Dizer de forma explícita qual é o objetivo de negócios força a ferramenta

[6:06] a cortar a enrolação e adotar uma postura muito mais analítica, direta e focada em resultados. É uma técnica de estruturação simples, mas que muda completamente o nível do relatório final. Isso se aplica perfeitamente a cenários corporativos super exigentes. Por exemplo, em salas de guerra de projetos gigantes, os notebooks podem ser integrados diretamente a sites inteiros do SharPoint. A não vai apenas ler um arquivo isolado, ela passa a entender todo o ecossistema do projeto. A mesma lógica vale para relatórios recorrentes, onde novos dados são alimentados em prontes já salvos para automatizar avaliações mensais, sem contar a criação automática de mapas mentais a partir de transcrições longas, capturando conhecimento de forma visual e muito mais clara. Transformar chates aleatórios num sistema inteligente e persistente de rotinas salvas cria, sem dúvida nenhuma, uma nova realidade no trabalho. Olhando pro dia a dia e para aquelas tarefas mais repetitivas do escritório, qual é aquele processo de

[7:06] relatório manual, lento e cansativo, que tá prestes a ser completamente automatizado usando essas técnicas estruturadas de inteligência artificial? A base já está montada.
