# Archify: Diagramas Interativos, Diagnóstico de Código e Documentação Viva com IA

Vídeo de Maurício Yokoyama Issei, publicado em 17 de dezembro de 2026 (6 min 8 s).
Assistir: https://www.youtube.com/watch?v=Q42oAVE1LZw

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
