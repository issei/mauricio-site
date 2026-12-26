---
id: TN2zVIrAbaI
slug: da11y-md-acessibilidade-no-figma-antes-do-primeiro-pixel
status: publicado
temas:
  - acessibilidade-e-design
  - engenharia-agentica
resumo: "O vídeo apresenta o DA11Y.md, de Felipe A. Carriço, protocolo que ensina o agente de IA do Figma a criar, analisar e entregar telas acessíveis antes do código: contraste e áreas de toque calculados, anotações no próprio arquivo, ordem de leitura aprovada por uma pessoa e as mesmas réguas do A11Y.md."
fontes:
  - url: https://fecarrico.github.io/da11ymd/
    titulo: "DA11Y.md · Acessibilidade antes do primeiro pixel"
    sustenta: "Site oficial do projeto (versão 0.2.0, em teste). Sustenta os três comandos (criar com a biblioteca do design system e desenhar a leitura da tela em cartões numerados; analisar contraste, áreas de toque, estados e texto com cálculo e anotar só o que corrigir; preparar o handoff com a ordem de leitura confirmada por uma pessoa com ✓ e nome), o exemplo de contraste 15,18:1, as categorias de anotação (corrigir aqui, erro do design system, perguntas) e a instalação como skill da comunidade do Figma."
    verificada: true
  - url: https://github.com/fecarrico/DA11Y.md
    titulo: "fecarrico/DA11Y.md"
    sustenta: "Repositório do projeto, de Felipe A. Carriço (licença MIT). Sustenta que o DA11Y.md é a edição de design do A11Y.md, com perfis, limites e modelo de severidade compilados de uma cópia fixa do A11Y.md; o nascimento num piloto com o agente do Figma em outubro de 2026; o nome lido como Dalí e o relógio derretido de \"A Persistência da Memória\" no logotipo; a carga dos guias de componente só quando a tarefa pede; e a frase de que o objetivo não é economia, é acessibilidade."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: "DA11Y.md: Acessibilidade no Figma Antes do Primeiro Pixel"
  publicado_em: 2026-10-23
  duracao: PT8M19S
  descricao: |-
    Neste vídeo, apresentamos o **DA11Y.md**, um protocolo desenvolvido para que o agente de Inteligência Artificial do Figma consiga projetar, analisar e anotar interfaces acessíveis diretamente no protótipo, antes mesmo do código ser escrito. 

    O **DA11Y.md** é o projeto "irmão" do **A11Y.md** (voltado para agentes de programação sob as diretrizes da WCAG 2.2). Ele garante que decisões essenciais de acessibilidade — como **contraste de cores**, **áreas de toque**, **estados de foco**, **mensagens de erro** e **ordem de leitura do leitor de tela** — já estejam definidas e validadas no arquivo do Figma.

    📌 **O que você vai conferir neste vídeo:**
    - **O que é o DA11Y.md:** Como integrar acessibilidade na etapa inicial do design.
    - **Comandos principais do agente no Figma:**
      - `/da11y create`: Para criar componentes utilizando a biblioteca do seu sistema de design.
      - `/da11y analyze`: Para medir contraste, alvos de toque e apontar correções diretamente na tela.
      - `/da11y prepare the accessibility handoff`: Para gerar o mapeamento da ordem de leitura para a equipe de desenvolvimento.
    - **Anotações e Relatórios Nativos:** Como as evidências e pareceres de acessibilidade ficam registrados no próprio arquivo do Figma.

    ---

    🔗 **Links e Fontes Oficiais:**
    - **Documentação Oficial do DA11Y.md:** https://fecarrico.github.io/da11ymd/
    - **Repositório no GitHub:** https://github.com/fecarrico/DA11Y.md
    - **Skill na Comunidade do Figma:** https://www.figma.com/community/skill/136973/da11y
    - **Conheça também o A11Y.md (para código):** https://fecarrico.github.io/a11ymd/en/

    👤 **Projeto idealizado por:** Felipe A. Carriço

    ---

    #Figma #Acessibilidade #DesignSystem #DA11Y #A11Y #UXDesign #UIUX #DesignAccessibility #IAnoFigma
  miniatura: https://i.ytimg.com/vi/TN2zVIrAbaI/maxresdefault.jpg
  visualizacoes: 26
  playlists: []
  legenda: automatica
  links_descricao:
    - https://fecarrico.github.io/da11ymd/
    - https://github.com/fecarrico/DA11Y.md
    - https://www.figma.com/community/skill/136973/da11y
    - https://fecarrico.github.io/a11ymd/en/
  coletado_em: 2026-11-07T22:16:07Z
---
## Acessibilidade antes do código

O vídeo trata de embutir regras rígidas de acessibilidade na raiz dos protótipos, antes da primeira linha de código [00:00].

A indústria costuma deixar as barreiras de acessibilidade para a fase de desenvolvimento [00:20]. É como consertar o encanamento depois de instalar e pintar as paredes: desperdiça tempo, cria atrito na equipe e aumenta os custos [00:42].

Muitas decisões de acessibilidade já estão no projeto antes de ele chegar ao time de desenvolvimento [00:42]. São elas [01:03]:

- O contraste das cores [01:03].
- O tamanho das áreas de toque no celular [01:03].
- Os estados de foco visível para quem navega só por teclado [01:03].
- O texto das mensagens de erro [01:03].
- A ordem de leitura para os leitores de tela [01:03].

O roteiro tem seis pontos: acessibilidade antes do código, o protocolo DA11Y, criar, analisar e entregar, evidências no arquivo, do design ao código, e a persistência da memória [01:23].

## O custo de corrigir no fim

Essa antecipação é o que o mercado chama de *shift left*: levar responsabilidades para o início do processo [01:45]. Quando o projeto visual ignora as diretrizes, a programação improvisa e conserta direto no código [02:02]. O produto final fica diferente do protótipo aprovado, e todos se frustram [02:06].

## O protocolo DA11Y.md

O DA11Y.md não é mais um plugin estético. É um protocolo: um conjunto rigoroso de regras, carregado de um repositório no GitHub, que ensina o agente de IA do Figma a criar telas e também a auditar e documentar a acessibilidade visual desde o início [02:27]. O projeto é de Felipe A. Carriço e está na versão 0.2.0, em teste.

## Criar, analisar e entregar

O protocolo tem três comandos [02:48].

O primeiro é criar. A IA não inventa telas fora do padrão: consulta os componentes da biblioteca do projeto, mantém cores e espaçamentos e entrega a tela com um rascunho da ordem de leitura [03:08].

O segundo é analisar. A IA não estima: calcula. Mede as taxas de contraste e o tamanho das áreas interativas, anota na tela o que precisa ser ajustado e cria um relatório com as falhas numeradas [03:30].

O terceiro é o handoff, a entrega para a engenharia. A ferramenta simula as pausas de um leitor de tela e as desenha como cartões numerados na interface [03:52]. O processo exige validação: segundo o vídeo, quem desenha dá o visto final, e o olhar humano não fica de fora [04:13]. O site do projeto descreve um processo diferente: a pessoa confirma a leitura em cada cartão com uma linha que leva ✓ e o seu nome, e a tela só é aprovada depois que alguém que não desenhou confere.

## Calcular sempre, estimar nunca

O protocolo não olha uma cor e diz que está bom. Ele faz o cálculo com base nas diretrizes de acessibilidade e entrega um número, como um contraste de 15,18:1 [04:34].

Para não virar uma planilha, o agente prende etiquetas visuais ao lado dos elementos com problema [04:56]. Segundo o vídeo, os avisos separam a sugestão de leitura, o defeito daquela tela e o problema que vem do design system [05:04]. No site do projeto, os erros do design system ficam numerados só na página de relatório, não na etiqueta ao lado do elemento. Os cálculos completos ficam no relatório; os reparos urgentes aparecem direto na tela [05:16].

## Do design ao código

O DA11Y.md tem um projeto irmão [05:29]. Ele cuida da parte visual, e o A11Y.md cuida da engenharia, ensinando agentes de programação a seguir as regras da WCAG [05:37]. Como os dois usam as mesmas réguas numéricas e os mesmos níveis de severidade, o vídeo diz que nenhuma informação se perde entre design e código [05:58].

## A persistência da memória

A sigla DA11Y soa como "Dalí", uma homenagem a Salvador Dalí. A letra "a" do logotipo tem a silhueta do relógio derretido de "A Persistência da Memória" [06:19].

A brincadeira tem um fundo sério. Rodar IA gasta tokens, então a ferramenta carrega as regras só quando são necessárias [06:40]. Mas o documento do projeto deixa claro que a prioridade não é a economia: é garantir produtos que todas as pessoas consigam usar [07:01].

O relógio derretido é a metáfora da ambição do projeto: tornar a acessibilidade um contexto persistente na memória do agente [07:01]. A acessibilidade deixa de ser uma lista conferida às pressas no fim e vira uma consciência contínua em cada passo [07:22].

A provocação final pergunta como as experiências digitais vão mudar quando a inclusão ficar fixa na memória dos agentes, ligando design e programação [07:42]. Para o vídeo, é a chance de construir uma internet feita para todos desde o primeiro pixel [08:03].

## Perguntas frequentes

### Qual a diferença entre o DA11Y.md e o A11Y.md?

O DA11Y.md orienta o agente de design do Figma, antes de existir código. O A11Y.md orienta agentes de programação a escrever código conforme a WCAG. Os dois usam as mesmas réguas e os mesmos níveis de severidade [05:37].

### O agente do Figma aprova a acessibilidade sozinho?

Não. No handoff, a ordem de leitura sai como rascunho em cartões numerados, e quem desenha precisa confirmar essa leitura [04:13]. Segundo o site do projeto, a tela só é aprovada depois que alguém que não a desenhou confere.
