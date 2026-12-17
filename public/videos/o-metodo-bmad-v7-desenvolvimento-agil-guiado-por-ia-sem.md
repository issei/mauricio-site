# O Método BMad V7: Desenvolvimento Ágil Guiado por IA sem Perder o Controle

O vídeo apresenta o BMad Method V7, uma abordagem de desenvolvimento ágil guiado por IA que troca o prompt solto por agentes especialistas coordenados pelo agente bmad. Explica a degradação do contexto, a divulgação progressiva, as trilhas rápida e completa, o ciclo do bmad-build e os módulos além do software.

Vídeo de Maurício Yokoyama Issei, publicado em 17 de dezembro de 2026 (7 min 5 s).
Assistir: https://www.youtube.com/watch?v=M51Ij1ntOUI

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O problema: a IA como máquina de salgadinhos

O vídeo começa por uma constatação: a IA mudou o jeito de criar software, mas, passada a empolgação, sobra a frustração com código que quebra na primeira tentativa de escalar o projeto [00:14]. O BMad Method V7 propõe uma abordagem mais estruturada e ágil para esse problema [00:25].

A IA vai bem em tarefas pequenas e isoladas [00:51]. Quando a arquitetura fica complexa ou as decisões de produto pedem entendimento mais profundo, depender de um único modelo para todo o trabalho começa a falhar [01:05].

A imagem usada no vídeo é a da máquina de salgadinhos: a pessoa insere um prompt como quem insere uma moeda e torce pelo melhor [01:17]. Isso funciona para um protótipo rápido, mas quebra quando a complexidade aumenta. A IA devolve soluções genéricas, código repetitivo ou perde o foco do negócio [01:30]. A documentação do BMad descreve o mesmo problema assim: os assistentes de código implementam bem, mas transformam suposições não ditas em código [00:51].

## Degradação do contexto

O vídeo chama a causa dessa falha de **podridão de contexto** (*context rot*) [01:30]. Ela aparece quando dezenas de regras, especificações enormes e habilidades isoladas vão para a mesma janela de contexto da IA [01:44]. É como empilhar 50 manuais na mesa de alguém e pedir que leia tudo de uma vez: a IA se confunde, gasta tokens sem necessidade e esquece as regras principais do projeto [01:57].

## Da linha de montagem para a oficina

A proposta do BMad é sair da linha de montagem rígida, cheia de truques de prompt, e entrar numa oficina colaborativa [02:10]. O vídeo descreve o método como um ecossistema modular e de código aberto, em que todos falam uma linguagem comum e que se adapta aos fluxos de trabalho que a equipe já usa [02:27]. O repositório confirma que o projeto é gratuito, tem licença MIT e foi reconstruído na V7 sobre o formato aberto *Agent Skills* [02:27].

## Os agentes especialistas

Nessa oficina, a intenção humana fica no controle [02:42]. Em vez de um único agente com um prompt gigante, o trabalho é dividido entre especialistas que atuam como treinadores [02:56]:

- **Mary**: análise de negócios [02:56];
- **John**: gerente de produto (PM) [03:10];
- **Sofia**: *product owner*, organiza iniciativas, épicos e histórias [03:10];
- **Sally**: experiência do usuário (UX) [03:10];
- **Winston**: arquitetura de sistemas [03:10];
- **Amelia**: desenvolvimento, com a mão no código [03:10].

Quem coordena tudo é o **agente `bmad`**, descrito como um chefe de gabinete (*Chief of Staff*) [03:22]. Segundo a documentação, ele lê os módulos instalados e a pasta do projeto antes de responder, indica o próximo passo, mantém a instalação atualizada e não apaga arquivos nem roda migrações sem a sua aprovação [03:22].

## Divulgação progressiva

Tantos especialistas levantam uma dúvida técnica: isso não piora a degradação do contexto [03:36]? Se todos os agentes carregarem todas as habilidades ao mesmo tempo, o modelo pode travar antes da primeira linha de código [03:49].

A resposta do BMad é a **divulgação progressiva** (*progressive disclosure*): a IA carrega sob demanda só a habilidade ou o especialista que a conversa exige, e o resto fica fora do contexto [04:02]. Desenhar uma *landing page* simples é uma conversa diferente de arquitetar um sistema corporativo complexo [04:13].

No repositório, isso aparece de três formas [04:02]:

- cada especialista oferece as capacidades dele durante a conversa, em vez de dezenas de skills soltas instaladas ("zero skill bloat") [04:02];
- o arquivo principal de cada skill carrega só o que toda execução precisa, e o resto fica em referências lidas sob demanda [04:02];
- o plano do `bmad-build` mira 900 a 1.300 tokens; acima de 1.600, o modelo do plano avisa que o risco de degradação do contexto é alto [04:13].

## Via rápida ou profundidade total

O processo se ajusta ao tamanho do problema, sem burocracia inútil [04:28]:

- **Via rápida** (*Fast Lane*): um bug chato numa terça à tarde vai direto para a desenvolvedora Amelia, sem cerimônia [04:28]. A documentação acrescenta que o `bmad-build` dispensa PRD, arquitetura e tickets, mas ainda escreve um plano compacto da mudança [04:41].
- **Profundidade total** (*Full Depth*): uma ideia grande ou ainda nebulosa é esclarecida, planejada, desenhada, fatiada em partes menores e só então construída [04:41].

Assim, cada tarefa recebe o nível de processo que exige [04:58].

## O ciclo do `bmad-build`

Na hora de implementar, o comando `bmad-build` executa um ciclo em etapas [04:58]:

1. entende o objetivo e investiga o código em silêncio [05:12];
2. gera um plano e pede aprovação [05:12];
3. escreve o código e chama subagentes para revisar, rodar testes e conferir se tudo segue o plano [05:12];
4. só no fim uma pessoa entra para inspecionar o resultado [05:25].

A revisão exaustiva acontece antes da intervenção humana, o que economiza horas de idas e vindas [05:25]. Pela documentação, mudanças de até cerca de 100 linhas seguem a rota *one-shot*, sem parada para aprovar o plano, e a construção sempre para no estado `built`: só uma pessoa marca a história como concluída [05:12].

A revisão tem dois modos [05:25]:

- `quick`, padrão no `bmad-build`: um revisor, sem contexto prévio, contra o plano, as regras do projeto e o diff [05:25];
- `thorough`, padrão no `bmad-code-review`: quatro lentes independentes em paralelo, chamadas *Blind Hunter*, *Edge Case Hunter*, *Verification Gap Reviewer* e *Intent Alignment Auditor* [05:25].

Depois das lentes, uma triagem confirma cada achado no código e o classifica como correção clara (*patch*), bug que já existia (*defer*) ou decisão que cabe a você (*decision needed*) [05:25].

## Código legado (*brownfield*)

O método não serve só para projeto novo, numa pasta vazia [05:37]. Ele também funciona em código *brownfield*: o sistema legado de dez anos, bagunçado, que tira o sono da equipe [05:37]. O BMad examina sistemas em produção, acha os pontos de atrito e cria mapas de contexto enxutos [05:49]. Também ajuda a aposentar documentos obsoletos e a focar no que interessa para as novas implementações [05:49].

A documentação explica o motivo: agentes leem código-fonte com precisão, e descrições em prosa de um código que eles podem ler criam contradições e cópias desatualizadas [05:49]. Por isso, a recomendação é manter um bloco curto e verificado de instruções no `AGENTS.md` [05:49].

## Além da engenharia de software

O ecossistema vai além de escrever código [06:01]. O vídeo cita três módulos [06:15]:

- **Founder**: a agente Nadia aconselha fundadores sobre preços e ensaia apresentações para investidores [06:15];
- **Creative**: a agente Clio avalia o tom de voz para evitar textos com cara de robô em artigos e apresentações [06:15];
- **Toolsmith**: cria e ajusta skills personalizadas [06:26].

O repositório lista ainda o **Test Architect (TEA)**, para estratégia de testes, o **BMad Loop**, que conduz a construção de épicos sem supervisão, e o **Game Dev Studio**, que em dezembro de 2026 ainda está na versão V6.12 [06:26].

## A provocação final

O vídeo fecha com uma pergunta: se pararmos de tratar a tecnologia como máquina de salgadinhos e passarmos a usá-la como um conselho de especialistas que amplia o raciocínio humano, qual é o limite do que a mente pode construir [06:41]? A intenção humana ganha força quando é bem orquestrada [06:54].

## Perguntas frequentes

### O que é a degradação do contexto (*context rot*)?

É a perda de qualidade quando a janela de contexto da IA recebe regras, especificações e habilidades demais ao mesmo tempo: a IA se confunde, gasta tokens e esquece as regras principais [01:44].

### Toda mudança precisa passar por todos os agentes?

Não. Uma mudança pequena e clara vai pela via rápida, direto para a Amelia e o `bmad-build`. Só ideias grandes ou nebulosas passam por esclarecimento, planejamento e fatiamento [04:28].

### Quando uma pessoa revisa o código gerado pelo `bmad-build`?

No fim do ciclo, depois que subagentes já revisaram o código, rodaram os testes e conferiram o plano [05:25].

## Fontes

- [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD): Repositório oficial (versão 7.2.1, de 06/12/2026; V7 lançada em 29/11/2026). Sustenta a licença MIT, o formato aberto Agent Skills, o 'zero skill bloat', as trilhas Fast Lane e Full Depth, o pré-requisito de Node.js 22+ e uv, o comando npx bmad-method e a lista de módulos opcionais (Toolsmith, Founder, Creative, TEA, BMad Loop e Game Dev Studio, este ainda na V6.12).
- [The BMad Agent](https://docs.bmad-method.org/start/the-bmad-agent/): Sustenta que o agente bmad é o Chief of Staff instalado com o Core Tools, que lê os módulos instalados e a pasta do projeto antes de responder, mantém a instalação atualizada e não apaga arquivos nem roda migrações sem aprovação.
- [Skills and Agents](https://docs.bmad-method.org/reference/skills-and-agents/): Catálogo das skills e agentes. Sustenta os papéis de Mary (analista), John (PM), Sally (UX), Winston (arquiteto), Sofia (PO) e Amelia (desenvolvedora).
- [Build a Change](https://docs.bmad-method.org/build/build-a-change/): Sustenta o ciclo do bmad-build: investigação silenciosa, risco, rota one-shot até cerca de 100 linhas, Checkpoint 1 de aprovação do plano na rota completa, implementação em subagente limpo e revisão independente.
- [Review a Change](https://docs.bmad-method.org/build/review-a-change/): Sustenta os modos quick (1 revisor) e thorough (4 lentes em paralelo: Blind Hunter, Edge Case Hunter, Verification Gap Reviewer e Intent Alignment Auditor) e a triagem em patch, defer e decision needed.

Revisado por Maurício Yokoyama Issei em 17 de dezembro de 2026.

Assuntos: [Engenharia agêntica](https://mauricio.issei.com.br/temas/engenharia-agentica), [Especificação e desenvolvimento](https://mauricio.issei.com.br/temas/especificacao-e-desenvolvimento)

## Sobre o vídeo

Assistentes de código são ótimos para implementar, mas muitas vezes transformam suposições não ditas em código. Neste vídeo, exploramos o **BMad Method V7** — uma abordagem de Desenvolvimento Ágil Guiado por IA (*Agile AI-Driven Development*) feita para transformar ideias em software funcional sem abrir mão do pensamento crítico e das decisões de arquitetura.

**O que você vai ver por aqui:**
* **O BMad Agent (`bmad`):** Seu "Chief of Staff" dentro da ferramenta de código, que mantém tudo atualizado, gerencia módulos, responde dúvidas com base no que está instalado e roteia as *skills* certas para cada tarefa.
* **Processo sob medida (Fast Lane vs. Full Depth):** Mudanças pequenas vão direto para a implementação com o `bmad-build` sem burocracia, enquanto iniciativas maiores escalam para agentes especialistas — Mary (Analista de Negócios), John (PM), Sally (UX), Winston (Arquiteto), Sofia (PO) e Amelia (Dev).
* **Construção e Revisão Independente:** Como o `bmad-build` e o `bmad-code-review` planejam, implementam, testam e revisam alterações com múltiplas lentes independentes antes mesmo da sua revisão humana.
* **Ecossistema Aberto e Modular:** Compatível com o formato aberto *Agent Skills* em dezenas de ferramentas (como Claude Code, Codex e Cursor), gratuito, com licença MIT e expansível com módulos como Toolsmith, Founder, Creative, Test Architect (TEA), BMad Loop e Game Dev Studio.

**Como começar no seu projeto:**
Rode `npx bmad-method` no terminal, abra sua ferramenta de código e converse com o agente.

---

### 🔗 Fontes e Links Citados
* **Documentação Oficial (Build Software with BMad):** https://docs.bmad-method.org/
* **The BMad Agent:** https://docs.bmad-method.org/start/the-bmad-agent/
* **Build a Change:** https://docs.bmad-method.org/build/build-a-change/
* **Review a Change:** https://docs.bmad-method.org/build/review-a-change/
* **Skills and Agents:** https://docs.bmad-method.org/reference/skills-and-agents/
* **GitHub Oficial (BMAD-METHOD):** https://github.com/bmad-code-org/BMAD-METHOD
* **Canal Oficial no YouTube (BMad Code):** https://www.youtube.com/@BMadCode

#BMadMethod #BMadV7 #DesenvolvimentoAgil #IA #AgileAIDrivenDevelopment #EngenhariaDeSoftware

## Transcrição

_Transcrição automática, não revisada._

[0:00] Bem-vindos a esta análise sobre o método Bimed V7. Hoje a gente vai olhar de perto como o desenvolvimento de software com inteligência artificial tá indo muito além daquela geração de código básica que costuma ser bem frágil. A verdade é que a IA mudou o jogo de como criamos software, mas quando aquela empolgação inicial passa, o que sobra quase sempre é a frustração de lidar com códigos que quebram logo na primeira tentativa de escalar o projeto. A gente sabe que as equipes enfrentam desafios bem reais e é por isso que o Bimed V7 propõe uma mudança total de paradigma. A ideia aqui é trazer uma abordagem infinitamente mais estruturada, ágil e madura. Então para começar, vamos fazer uma pergunta que não quer calar. Por que aquelas ferramentas modernas de codificação por Iá, que parecem um truque de mágica no começo, acabam batendo de frente num muro de tijolos quando o projeto cresce? É um fato que a IA é fantástica para tarefas isoladas, daquelas bem pequenas, mas a coisa muda de figura quando a arquitetura fica complexa ou quando as decisões de produto pedem um entendimento mais profundo. Aquela magia simplesmente

[1:00] evapora. Depender de um único modelo de A para fazer todo o trabalho pesado ao mesmo tempo, começa a mostrar sérias rachaduras. Essa citação na tela captura brilhantemente o que tantas equipes de desenvolvimento estão sentindo na pele hoje. Tratar uma inteligência artificial como se fosse uma máquina de salgadinhos, sabe? onde a gente insere um prompt como se fosse uma moeda e torce pelo melhor. Até pode funcionar para um protótipo rápido, mas a realidade é que esse método quebra muito rápido à medida que a complexidade aumenta. A IA acaba cuspendo soluções genéricas, aquele código frouxo e repetitivo ou o que é pior ainda, ela perde completamente o foco do que realmente importa pro negócio daquele projeto. E a chave para entender o porquê dessa falha é um conceito chamado podridão de contexto. Basicamente isso acontece quando a gente soca dezenas de regras, especificações gigantes e habilidades isoladas na mesma janela de contexto da IA. Imagina só empilhar 50 manuais enormes na mesa de alguém e mandar ler tudo de uma vez. Inevitavelmente, a Ia fica super confusa, gasta token sem necessidade e

[2:02] acaba esquecendo as regras principais do projeto. Ficar acumulando especificações num único lugar e usar prompts estáticos vai totalmente contra a evolução natural dos modelos, criando um ambiente de desenvolvimento insustentável. Mas e se a gente mudasse a abordagem? Bem-vindo à oficina. O método BMED propõe exatamente isso, sair daquela linha de montagem rígida, cheia de hacks de prompt e entrar numa oficina colaborativa. O jeito antigo de fazer as coisas é como empilhar a papelada que vai apodrecendo. Já o jeito BMAD funciona como uma oficina de código aberto com curadoria profissional. É um ecossistema modular incrível. Todo mundo fala uma linguagem compartilhada e o mais importante de tudo, ele se molda os fluxos de trabalho que a equipe já usa sem forçar processos engessados. Vamos conhecer as personas especialistas. Dentro dessa oficina, a intenção humana tá sempre no controle. Em vez de jogar tudo nas costas de um único agente de IA com um prompt gigantesco, as tarefas são divididas entre especialistas que agem

[3:03] como coaches de A. Dá só uma olhada. A gente tem a Mary para análise de negócios, o John como product, a Sofia organizando os épicos como product owner, a Cell cuidando da experiência do usuário, o Winston resolvendo arquitetura de sistemas e a Amélia com a mão na massa no código. E o maestro de tudo isso é o agente Bimed, uma espécie de chefe de gabinete que orquestra todo o fluxo de trabalho sem o menor esforço. Agora vamos falar sobre a mágica da divulgação progressiva. Por quê? Claro, colocar esse monte de coaches no jogo levanta uma baita dúvida técnica. É super natural pensar, pera aí, empilhar todos esses especialistas não vai só acelerar o problema da podridão de contexto? Afinal, se todos esses agentes tentarem falar ao mesmo tempo e carregar todas as habilidades deles na memória, o modelo não vai travar antes mesmo de escrever a primeira linha de código. E é aqui que entra o grande polo do gato do motor BMAD, a divulgação progressiva. Essa técnica garante que a IA só carregue sob demanda exatamente a habilidade ou o especialista que a

[4:04] conversa atual exige. Tudo que não for estritamente necessário no momento fica totalmente de fora do contexto para evitar inchaço. Pensa bem, desenhar uma landing page simples é uma conversa completamente diferente de arquitetar um sistema corporativo super complexo, certo? A divulgação progressiva mantém as ferramentas afiadas e a memória daria limpa. E isso nos leva à escolha entre a via rápida ou a profundidade total. Essa facilitação modular precisa se adaptar ao tamanho da encrenca, sem burocracia inútil. Imagina um bugzinho chato numa terça tarde. Isso exige zero cerimônia. Pela via rápida, a gente vai direto pra desenvolvedora Amélia e resolve de forma limpa. Agora, se a ideia é gigantesca ou ainda tá meio nebulosa, a gente usa a profundidade total. Nesse caso, primeiro a ideia é clarificada, depois planejada, desenhada, fatiada em partes menores e só então construída. Ou seja, usa-se o nível exato de processo que cada tarefa exige. Na hora de implementar, de fato, tem um comando ou bem build que executa

[5:06] um loop autônomo simplesmente sensacional. Primeiro ele entende o objetivo e investiga o código de forma silenciosa. Depois ele gera um plano e pede aprovação. A terceira etapa é onde ele escreve o código e já chama outros subagentes para revisar a chica testes e ver se tá tudo alinhado com o plano. E só no final uma pessoa real entra para inspecionar o resultado. Pensando tanto de horas de batevolta que isso economiza, a revisão super exaustiva acontece antes mesmo da intervenção humana. Ah, e um detalhe crucial, isso não serve só para projeto novinho que tá começando numa pasta vazia. Esse método brilha demais naqueles códigos Brownfield, que é um jeito educado de chamar aquele sistema ligado de 10 anos atrás, todo bagunçado, que dá pesadelos na equipe. O bimé consegue escanear esses sistemas rodando em produção, acha os pontos de atrito e cria mapas de contextos super inxutos. Ele ajuda a aposentar de vez documentos obsoletos, focando só no que interessa para as novas implementações. É clareza no meio do caos. Indo além da engenharia de software. O mais fascinante é que depois de

[6:07] construir esse motor todo, ficou óbvio que o potencial dele vai muito além de só escrever código. O ecossistema tem módulos bem amplos. A gente tem a Naddia, por exemplo, que funciona como uma conselheira de fundadores, dando coaching de preços e ensaiando pit para investidores. Tem a Clio, que avalia o tom de voz na escrita para evitar aqueles textos com o cara de robô em artigos e apresentações. E o Toolsmith focado em criar e afinar novas habilidades customizadas. É a prova de que essa oficina pode estruturar negócios inteiros e projetos criativos com a mesma precisão. Para fechar nossa análise, fica essa provocação final. Quando a gente para de tratar a tecnologia como uma maquininha de salgadinhos e passa a usá-la como um conselho de especialistas, trabalhando de forma ágil para escalar o raciocínio humano, qual é o limite do que a mente pode construir? A intenção humana ganha super poderes quando é bem orquestrada. E essa é exatamente a nova fronteira que o método Bm V7 acaba de abrir.
