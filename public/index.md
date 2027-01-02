# Maurício Yokoyama Issei

Arquiteto de Soluções Sênior

**Da incerteza à especificação. Da especificação à produção.**

Mais de 20 anos de experiência em engenharia de software, integração de sistemas e liderança técnica.

> Página inicial, gerada por scripts/home/gen-home.mjs. HTML: https://mauricio.issei.com.br/

Investigo, construo e compartilho conhecimento sobre arquitetura, tecnologia e inteligência artificial.

## Meu método de trabalho

- **Escutar · Investigar · Estudar.** Quase tudo começa com uma pergunta. Antes de responder, desmonto a pergunta e estudo cada parte. Exemplo: "Como tirar do time o trabalho manual?" — Quem vai operar? (Runbook · Plantão); O que pode falhar? (Incidentes · Logs); Como saber se funciona? (Aceite · Métricas).
- **Sintetizar · Aprender.** Depois fecho as fontes e explico do zero. É aí que separo o que entendi do que só li. Síntese: "Só automatizo o que alguém consegue operar, ver falhar e medir."
- **Projetar · Construir · Validar.** Desenho para que outra pessoa consiga operar. Construo em passos pequenos, e o teste diz se está certo. Execução real do gate deste site: build, espelhos /en/ em dia, artefatos gerados em dia, coerência global do site, orçamento de performance.
- **Sustentar · Orquestrar · Evoluir.** Na crise, o tempo conta. Com o time, primeiro estabilizo; depois investigo a causa raiz. A causa vira a próxima pergunta. Estados de um incidente: Incidente aberto → Serviço estabilizado → Causa raiz encontrada.
- **Integrar · Ensinar · Compartilhar.** O que consigo explicar, publico. Ensinar consolida o que aprendi. Exemplo: [Engenharia de Agentes de IA](https://mauricio.issei.com.br/engenharia-agentes-ia), com dez princípios: O LLM é um componente, não o piloto; Determinismo é invariante testável; Separe o Cérebro da Vitrine; Determinístico-primeiro; Contratos rígidos em toda fronteira; Isole as camadas epistêmicas; Abrace o Mundo Aberto; Governe o orçamento com ledgers; Governança fail-closed; Explique, não exponha o número.

## Minha história

Comecei escrevendo código. Com o tempo, passei a responder também por times, contratos e sistemas em produção, em meios de pagamento, serviços financeiros e seguros. Agora, como arquiteto, olho o sistema inteiro e as decisões que ligam o negócio à tecnologia.

- **1997:** Curso técnico em processamento de dados
- **2003–2012:** 9 anos como Analista de Desenvolvimento na Sysgen
- **2012–2017:** 6 anos em Sustentação e Inovação na Indra
- **2018–2026:** 9 anos em Sustentação, como Tech Lead e, no fim, Desenvolvedor na Rede
- **desde 2024:** Em paralelo: arquitetura, IA aplicada, engenharia de agentes e ensino
- **2027–hoje:** Arquiteto de Soluções Sênior no Itaú Unibanco

Carreira completa: https://mauricio.issei.com.br/curriculo

## Minhas ideias

As ferramentas mudaram; as perguntas, não.

Hoje estudo agentes de IA perguntando o mesmo de sempre: quem vai operar, o que pode falhar, como saber se funciona. Escrevo e gravo o que ainda estou tentando entender.

- [Riscos de produto](https://mauricio.issei.com.br/riscos-de-produto) — Artigo
- [08 - Trabalho na Era da IA](https://mauricio.issei.com.br/videos/08-trabalho-na-era-da-ia) — Vídeo com artigo
- [A Alquimia do Poder](https://mauricio.issei.com.br/videos/a-alquimia-do-poder) — Vídeo com artigo

Todos os conteúdos: https://mauricio.issei.com.br/catalogo · Vídeos do canal: https://mauricio.issei.com.br/videos

## Meus projetos

Projetos autorais, da concepção à operação. Em cada um: o problema, a decisão, a evidência e o que aprendi.

### [Agent Ready](https://mauricio.issei.com.br/agent-ready)

- **Problema:** Um agente de IA chega sem sessão, sem layout e sem contexto, e não sabe o que o site oferece.
- **Decisão:** Descoberta, formatos e contratos publicados para que agentes consigam usar este domínio.
- **Evidência:** 16 checks aprovados, 0 reprovados e 6 neutros no IsItAgentReady, em 7 de setembro de 2026. Em Markdown, uma página cai de 197 KB para 3,7 KB.
- **Aprendizado:** Um score 100 não prova que o agente consegue agir. O contrato publicado é uma promessa, e quem a cumpre é o serviço.

*construir · ensinar*

### [Case Agents](https://mauricio.issei.com.br/case-agents)

- **Problema:** Um agente bancário precisa escolher 2 ferramentas entre 285. A ferramenta errada pode alterar o cadastro de quem só fez uma pergunta.
- **Decisão:** Uma barreira de quatro camadas antes da execução, porque a tool errada não é uma aproximação aceitável.
- **Evidência:** No benchmark do MVP, as execuções incorretas caíram de 7 para 0, com 72 testes e nenhum pulado. Não é medida de produção.
- **Aprendizado:** O problema era o catálogo, não a vetorização. Leitura e escrita sobre o mesmo objeto só se separam por uma restrição declarada.

*investigar · projetar*

### [Acessibilidade](https://mauricio.issei.com.br/acessibilidade)

- **Problema:** Uma interface pode passar no teste e ainda bloquear quem usa teclado, leitor de tela ou zoom.
- **Decisão:** Uma catraca no gate impede que a dívida de acessibilidade detectável volte a subir.
- **Evidência:** 207 ocorrências na primeira medição automática, em 3 de outubro de 2026, e 0 no gate em 5 de outubro, fora de 7 páginas utilitárias. Nenhum teste com leitor de tela real até agora.
- **Aprendizado:** Zero no gate automatizado não significa ausência de barreiras. A verificação humana continua pendente.

*validar · sustentar*

### [Boutique Empresarial](https://mauricio.issei.com.br/boutique-empresarial-showcase)

- **Problema:** Um funil de diagnóstico gratuito, com formulário de 7 etapas, sem servidor dedicado para manter.
- **Decisão:** Site estático, especificação antes do código e um pipeline agêntico com gate determinístico.
- **Evidência:** O deploy só sai com o gate verde: build, testes Playwright em Chromium, Firefox e WebKit e auditoria de acessibilidade com axe.
- **Aprendizado:** Modelo caro decide, modelo barato executa, o gate arbitra.

*projetar · orquestrar*

## Para agentes de IA

- [cv-for-ai.md](/cv-for-ai.md) — Currículo detalhado e stack técnica
- [career-highlights-star.md](/career-highlights-star.md) — Projetos no formato STAR
- [cv.json](/cv.json) — Dados estruturados do currículo
- [catalogo.md](/catalogo.md) — Todos os conteúdos, por tema
- [llms.txt](/llms.txt) — Índice de documentação para IA
- [llms-full.txt](/llms-full.txt) — Documentação completa concatenada
- [agent-catalog](/.well-known/agent-catalog) — Endpoints disponíveis

## Contato

Se algum destes temas despertou sua curiosidade, vamos trocar conhecimentos e experiências.

- E-mail: mauricio@issei.com.br
- LinkedIn: https://www.linkedin.com/in/mauricioissei/
- GitHub: https://github.com/issei
- YouTube: https://www.youtube.com/@MauricioIssei
