# Archify: Diagramas Interativos, Diagnóstico de Código e Documentação Viva com IA

O vídeo apresenta o Archify, uma skill de código aberto para agentes de IA que transforma um pedido em linguagem natural, ou a leitura de um repositório, em diagramas HTML interativos e validados. Mostra o processo de geração e entrega atômica, os 10 tipos de diagrama, o diagnóstico de arquitetura por análise estática e o efeito disso na documentação.

Vídeo de Maurício Yokoyama Issei, publicado em 17 de dezembro de 2026 (6 min 8 s).
Assistir: https://www.youtube.com/watch?v=Q42oAVE1LZw

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O diagrama que conta uma mentira

Quem trabalha com engenharia de software conhece o problema do mapa de arquitetura desatualizado [00:03]. A equipe olha para um diagrama de sistema e percebe na hora que ele não tem nada a ver com o repositório atual [00:22].

O motivo é simples: o código muda todo dia [00:31]. Entra uma dependência nova, a lógica de cache muda, e o desenho feito há seis meses continua no mesmo lugar, mostrando um sistema que não existe mais [00:34]. Isso trava integrações, gera confusão e esconde problemas graves de acoplamento [00:41].

O vídeo apresenta o **Archify** como resposta a esse problema [00:47]. É uma ferramenta de código aberto que une os agentes de IA à precisão que a documentação técnica exige [00:11].

## O que é o Archify

O Archify não é mais um editor em que você arrasta caixas [00:52]. É uma **skill**: uma habilidade especializada que um agente de IA carrega e usa [00:56]. Ele trabalha com assistentes como Claude Code, Cursor e Codex [01:01]. O site oficial lista também OpenCode, GitHub Copilot e Devin, e a licença é Apache-2.0 [01:01].

A skill transforma um pedido em linguagem natural, ou a leitura do próprio código, em **diagramas HTML interativos e validados** [01:05]. O vídeo resume isso como documentação viva gerada sob demanda [01:13]. Segundo o repositório, você não precisa de um repositório para começar: uma descrição, um plano ou um diagrama Mermaid bastam [01:05].

A entrega é um só arquivo HTML [02:00]. Quem recebe o arquivo abre no navegador, sem instalar o Archify, e as interações vão junto [02:03].

## Um compilador de lógica visual

O vídeo descreve o Archify como um **compilador de lógica visual** [01:35]. Nas ferramentas tradicionais, a pessoa puxa as linhas à mão ou aprende sintaxes como a do Mermaid, que ficam defasadas rápido [01:42]. Com o Archify, o caminho é outro [01:53]:

- o agente de IA gera um rascunho estruturado em JSON [01:55];
- o Archify compila esse rascunho em um arquivo HTML interativo, pronto para usar [02:00];
- ninguém precisa decorar sintaxe de marcação: basta dizer à IA o que precisa aparecer no diagrama [02:05].

Quando a entrada é um diagrama Mermaid, o agente lê o Mermaid para entender a topologia e escreve uma fonte nova do Archify, sem copiar o estilo [01:48].

## Como funciona a geração e a entrega atômica

Muita gente tem receio de que agentes de IA quebrem arquivos quando geram recursos visuais [02:19]. O Archify responde com um contrato de compilação rígido, em quatro passos [02:26]:

1. **Geração**: o agente gera um JSON tipado [02:31].
2. **Validação**: um validador confere o esquema e o layout [02:33].
3. **Pré-visualização**: um ciclo no desktop mostra o resultado em tempo real [02:37]. Segundo o repositório, esse passo é opcional [02:37].
4. **Entrega atômica**: o arquivo original só é substituído se a renderização passar em todas as verificações [02:42]. Um erro nunca sobrescreve um documento que já estava funcionando [02:48].

O vídeo cita nove verificações antes da entrega final [02:52]. Elas pegam problemas como texto saindo da caixa ou palavras quebrando nos limites da página no Chrome [02:56]. Se faltar espaço para uma legenda, a validação falha na hora e devolve um relatório exato do que corrigir no JSON, sem quebrar o diagrama atual [03:04].

No repositório, o comando que faz esse trabalho é o `finalize`. Ele roda as verificações de validação, entrega e conferência e, para diagramas nativos, uma checagem em um navegador real [02:52]. Para as páginas explicativas (*one-page answers*), o agente escreve um rascunho em Markdown em vez de JSON [02:31].

## Os 10 tipos de diagrama

Não existe um tamanho único para responder perguntas de arquitetura, então o Archify gera 10 tipos de diagrama [03:15]. O vídeo os agrupa assim [03:22]:

- **Mapas de sistema**: arquitetura (*Architecture*), fluxo de trabalho (*Workflow*) e sequência (*Sequence*), bons para entender camadas e APIs [03:28].
- **Dados e estrutura**: fluxo de dados (*Data Flow*), entidade-relacionamento (*ERD*), classes (*Class*) e árvore (*Tree*) [03:35].
- **Tempo e estado**: linha do tempo (*Timeline*), cascata (*Waterfall*) e ciclo de vida (*Lifecycle*) [03:42].

A própria IA escolhe o tipo de acordo com o contexto da pergunta [03:47].

Além dos diagramas, o repositório descreve as **one-page answers**: páginas que trazem a conclusão primeiro e respondem a uma subpergunta por painel, com texto, tabelas, etapas, gráficos, código e diagramas, em 4 estilos visuais e temas claro e escuro [03:47].

## Diagnóstico de arquitetura

O Archify não só desenha a partir de texto [03:58]. Ele analisa um repositório inteiro, offline, com **análise estática** [04:02]. Em vez de caixas genéricas, sem contexto de execução, ele gera dois modelos de dependência [04:08]:

- um **mapa estelar radial** (o *Atlas*), em que os módulos ficam em um anel e as dependências cruzam o anel [04:14];
- um **modelo 3D rotacionável** da mesma análise [04:14].

Os dois mostram a topologia real do sistema: como o código de fato se conecta [04:17].

A análise cobre JavaScript, TypeScript, Python, Rust, Java e C++, entre outras linguagens [04:28]. O guia oficial lista também Go e C [04:28]. O módulo vem dentro da skill, mas algumas linguagens precisam das ferramentas delas na máquina [04:34]:

- **Go**: Go 1.18 ou mais novo [04:34];
- **Rust**: Cargo 1.71 ou mais novo [04:34];
- **C e C++**: um arquivo `compile_commands.json` e a libclang [04:34].

O motor procura ciclos de dependência, pontos críticos de acoplamento e violações de camada [04:38]. Os contadores de problemas aparecem nos próprios componentes do diagrama de arquitetura [04:47]. A equipe vê na hora quais partes do código sofrem mais, e cada falha aponta para o arquivo de origem [04:51]. O repositório acrescenta que cada achado traz uma tarefa de correção que você entrega de volta ao agente [04:57].

## O futuro da documentação

A frase do site do Archify resume a ideia: peça em palavras simples e receba respostas em que se pode confiar [05:07]. O vídeo vê nisso o fim da barreira da sintaxe de diagramação [05:13]. A pessoa desenvolvedora pede à IA que analise um repositório ou explique um pull request e recebe uma interface rica e validada [05:20].

O walkthrough de pull request marca no diagrama o que mudou e pode anexar o diagrama a um PR no GitHub ou a um Merge Request no GitLab [05:24]. A skill complementar `archify-pr` oferece esse recurso enquanto você prepara o PR, só para mudanças relevantes [05:24].

O Archify também exporta histórias guiadas (*Story mode*) em vídeo de 1080p a 60 quadros por segundo [05:36]. Segundo o site, o formato é WebM ou MP4; os diagramas exportam também PNG, JPEG, WebP e SVG [05:36].

O vídeo fecha com uma pergunta: como vai ser documentada a próxima grande refatoração do seu código [05:41]? Depender de descrições manuais e quadros brancos estáticos parece coisa do passado [05:47]. A reflexão é sobre como a arquitetura pode viver dentro dos repositórios modernos [05:54].

## Perguntas frequentes

### Preciso aprender alguma sintaxe de diagrama para usar o Archify?

Não. Você descreve o que precisa aparecer, o agente gera um JSON e o Archify compila esse JSON em um HTML interativo [02:05].

### O Archify pode quebrar um diagrama que já funcionava?

Não, pelo desenho da entrega atômica: o arquivo só é substituído quando a nova versão passa em todas as verificações [02:42].

### Quais linguagens o diagnóstico de arquitetura analisa?

JavaScript, TypeScript, Python, Java, Go, Rust, C e C++, por análise estática [04:28]. Go, Rust e C/C++ precisam das ferramentas dessas linguagens instaladas [04:34].

## Fontes

- [Archify — Interactive Maps and One-Page Answers from Plain Words](https://archify.si/): Site oficial. Sustenta os 10 tipos de diagrama, os agentes compatíveis (Claude Code, Codex, Cursor, OpenCode, GitHub Copilot e Devin), a licença Apache-2.0, os formatos de exportação, o vídeo de Story em 1080p a 60 fps e a frase 'Ask in plain words. Get answers you can trust.'
- [tt-a1i/archify](https://github.com/tt-a1i/archify): Repositório oficial (versão estável 3.3.5). Sustenta que não é preciso um repositório para começar, a entrada por descrição ou Mermaid, a entrega em um só arquivo HTML, as one-page answers em 4 estilos, o Story mode, o walkthrough de PR/MR com a skill archify-pr, o JSON tipado, a pré-visualização opcional e a validação antes da entrega.
- [archify/SKILL.md](https://github.com/tt-a1i/archify/blob/main/archify/SKILL.md): Contrato da skill. Sustenta que o comando finalize roda as verificações validate, deliver, check e browser-check (navegador real) antes de entregar, e que o agente lê o Mermaid para entender a topologia e escreve uma fonte nova.
- [Code Analysis — USAGE.md](https://github.com/tt-a1i/archify/blob/main/archify/modules/code-analysis/docs/USAGE.md): Guia do diagnóstico. Sustenta as linguagens (JavaScript, TypeScript, Python, Java, Go, Rust, C e C++), um adaptador por execução, e os requisitos de ferramenta de Go (1.18+), Rust (Cargo 1.71+) e C/C++ (compile_commands.json e libclang).

Revisado por Maurício Yokoyama Issei em 17 de dezembro de 2026.

Assuntos: [Ferramentas de IA](https://mauricio.issei.com.br/temas/ferramentas-de-ia), [Especificação e desenvolvimento](https://mauricio.issei.com.br/temas/especificacao-e-desenvolvimento)

## Sobre o vídeo

Descubra como o **Archify** transforma ideias, planos ou repositórios de código inteiros em diagramas interativos e páginas explicativas (*one-page answers*) sem que você precise aprender nenhuma sintaxe de diagramação.

Neste vídeo, você vai entender:

🔹 **O que é o Archify (Conceito):**
Uma *Agent Skill* open-source (licença Apache-2.0) compatível com agentes de IA como Claude Code, Codex, Cursor, OpenCode, GitHub Copilot e Devin. Tudo é entregue em um único arquivo HTML autônomo e validado antes do envio.

🔹 **Os 10 tipos de diagramas gerados:**
O Archify escolhe e gera automaticamente o mapa ideal para a sua pergunta:
1. **Architecture** (componentes e fronteiras)
2. **Workflow** (fluxos e aprovações)
3. **Sequence** (chamadas e ordem de execução)
4. **Data Flow** (pipelines e linhagem de dados)
5. **Lifecycle** (estados e transições)
6. **ERD** (esquemas de banco de dados)
7. **Class / Interface** (tipos e contratos)
8. **Tree** (hierarquias)
9. **Timeline** (linha do tempo de eventos e incidentes)
10. **Waterfall** (distribuição de tempo e latência)

Além disso, permite criar respostas de uma página em 4 estilos visuais, apresentações em *Story mode* com exportação de vídeo em 1080p (WebM/MP4) e walkthroughs de Pull Requests/Merge Requests.

🔹 **Como é feito o Diagnóstico da Arquitetura (Code Analysis):**
Integrado diretamente à Skill (sem instalação extra), o diagnóstico realiza análise estática em repositórios **JS/TS, Python, Java, Go, Rust, C e C++**. Ele gera um arquivo HTML offline com um mapa estelar de dependências, um modelo 3D rotacionável e achados ranqueados — como ciclos de dependência, acoplamento excessivo, *hotspots* de complexidade e quebras de regras de camada — todos ligados ao código-fonte e acompanhados de tarefas de correção para o seu agente.

🔹 **Como funciona na prática:**
1. **Geração:** O agente cria uma representação tipada em JSON (ou rascunho em Markdown para páginas explicativas).
2. **Validação:** Validadores verificam esquema, layout, rotas e espaçamento de rótulos, retornando diagnósticos precisos em caso de erro.
3. **Entrega atômica:** Apenas versões aprovadas nas checagens substituem o arquivo anterior, garantindo um HTML portátil e pronto para explorar ou exportar (PNG, JPEG, WebP, SVG, WebM/MP4 ou PDF).

---

🔗 **Links e Fontes Oficiais:**
* **Site oficial do Archify:** https://archify.si/
* **Repositório no GitHub:** https://github.com/tt-a1i/archify
* **Contrato e documentação da Skill (`SKILL.md`):** https://github.com/tt-a1i/archify/blob/main/archify/SKILL.md
* **Guia de Análise de Código (`USAGE.md`):** https://github.com/tt-a1i/archify/blob/main/archify/modules/code-analysis/docs/USAGE.md

## Transcrição

_Transcrição automática, não revisada._

[0:00] Bom, vamos falar sobre o Warkfy. Se a gente trabalha com engenharia de software, com certeza já sentiu aquela dor de cabeça com mapeamento de arquitetura desatualizado, né? É exatamente esse problema que a gente vai analisar hoje. O WRFI é uma ferramenta de código aberto fascinante, porque consegue unir a inteligência dos agentes de IA com aquela precisão cirúrgica que a documentação técnica exige. Pensa só numa coisa. Quantas vezes a equipe olha para um diagrama de sistema, bate o olho e percebe na mesma hora que ele não tem nada a ver com o repositório atual? É um clássico. O código muda todo santo dia, entra a dependência nova, a lógica de cash muda e aquele desenho feito há 6 meses fica lá entocado contando uma mentira. Isso trava integrações, gera uma confusão tremenda e acaba escondendo problemas graves de acoplamento. E é aí que entra o arfal. Olha, é bom deixar claro que não estamos falando de mais um daqueles painéis de arrastar caixinha, etc. Não. A ideia aqui é ser uma skill, uma habilidade especializada para

[1:01] agentes de IA. Ele trabalha junto com assistentes como cloud code, cursor, codex e transforma um pedido em linguagem natural ou até lendo o próprio código em diagramas HTML interativos e validados. É literalmente documentação viva gerada sob demanda. A nossa análise vai focar em cinco pontos essenciais hoje. O conceito do Arkify, como ele funciona na prática, os 10 tipos de diagramas que ele gera, o diagnóstico da arquitetura e, por fim, o futuro da documentação. Vamos nessa. Sessão um, o conceito do Arkfy como um compilador de lógica visual. E essa comparação ilustra perfeitamente a diferença desse paradigma. Nas ferramentas tradicionais, a gente tem que puxar a linha na mão ou ficar prendendo aquelas sintaxes complexas, tipo mermaid, que, vamos ser sincero, ficam defasadas rapidinho. O Arify muda o jogo porque ele age como um compilador visual. O agente de A cospe um rascunho estruturado em JSON e o Archify compila isso num arquivo HTML

[2:03] interativo e pronto para usar. Zero necessidade de decorar sintaxe de marcação. Basta dizer para Iá o que precisa aparecer e pronto. Sessão dois, como o Arkify funciona e o seu pipeline de geração. Passando pra engenharia da coisa, a gente precisa entender o motor por trás disso. Muita gente tem receio de agentes de a quebrarem arquivos gerando recursos visuais, né? Mas o Arkfy tem um contrato de compilação super rígido em quatro passos. Primeiro, o agente gera um Jason tipado. Segundo, um validador checa se o esquema e o layout estão certinhos. O terceiro passo é um loop no desktop, que dá um preview em tempo real. E por último, o pulo do gato, a entrega atômica. Ele só substitui o arquivo original se a renderização tiver garantida. Ou seja, um erro jamais vai sobrescrever um documento que já estava funcionando. O sistema roda exatamente nove verificações de validação antes da entrega final. Sabe aquela tragédia visual de texto saindo da caixa ou palavras quebrando nos limites do navegador Chrome? Pois é, ele avalia

[3:04] tudo isso. Se faltar espaço para uma legenda, a validação falha na hora e devolve um relatório exato do que arrumar em Jon, sem quebrar absolutamente nada visualmente no processo. Sessão três, 10 tipos de diagramas e como esse mapeamento atende cada necessidade. Como não existe tamanho único para responder perguntas de arquitetura, o motor do ArtiFy gera 10 tipos diferentes de diagramas, tudo muito bem categorizado. Para mapas de sistema, a gente tem arquitetura, workflow e sequência, ótimos para entender camadas e API. Quando o foco é dados, tem fluxo de dados, entidade relacionamento, classes e árvores. E para analisar tempo ou estado, temos linha do tempo, cascata e ciclo de vida. É um verdadeiro canivete suíço e a própria IA escolhe qual utilizar dependendo do contexto da pergunta. Sessão quatro, diagnóstico da arquitetura. A análise estática profunda, o diagnóstico. A mágica não é só desenhar com base em texto. O arfile

[4:04] é um repositório inteiro, offline, usando análise estática. Em vez de entregar aqueles diagramas cheio de caixas generalizadas e teóricas que não tem contexto de execução, ele gera modelos de dependência 3D rotacionáveis em mapas estrelares radiais. Isso mostra a verdadeira topologia do sistema, ou seja, como o código realmente se conecta na vida real. E essa análise vai fundo. O sistema varre código em JavaScript, Typeescript, Python, Rust, Java, C++, entre outras, puramente via análise estática, zero dependências de tempo de execução. O motor rastreia ativamente ciclos de dependência perigosos, detecta pontos críticos de acoplamento e avisa sobre violações de camadas. E o detalhe mais incrível, os contadores de problemas ficam literalmente colados nos componentes do diagrama. Bateu o olho, a equipe já sabe quais partes da base de código estão sofrendo mais, com as falhas vinculadas direto aos arquivos de origem. Sessão cinco, o futuro da documentação. Interativo, confiável e

[5:05] integrado. Peça em palavras simples. Obtenha respostas nas quais se pode confiar. Essa frase resume perfeitamente a filosofia da ferramenta. O futuro que a gente enxerga aqui é o fim total da barreira da sintasse de diagramação. É sobre permitir que desenvolvedores foquem no que importa, pedindo para ia analisar um repositório ou explicar um pull request novo, recebendo de volta uma interface rica, validada e visualmente impecável. Sabendo que agora é possível mapear o código instantaneamente, gerar explicações interativas e até exportar passos de histórias em vídeo de 1080p a 60 frames por segundo, fica a pergunta: como a documentação da próxima grande refatoração de base de código vai ser feita? Depender de descrições manuais e quadros brancos estáticos, parece tá virando coisa do passado. Essa ferramenta traz uma reflexão vital sobre como a arquitetura pode e deve viver e respirar dentro dos repositórios modernos. Fica aí o pensamento para a equipe. Até a próxima análise.
