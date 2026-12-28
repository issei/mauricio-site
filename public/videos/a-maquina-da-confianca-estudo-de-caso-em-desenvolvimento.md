# A Máquina da Confiança: Estudo de Caso em Desenvolvimento Agêntico Bancário

Estudo de caso simulado sobre o roteamento de um agente de atendimento de um banco fictício. Em vez de mandar tudo ao modelo de linguagem, camadas determinísticas filtram a pergunta, reduzem o catálogo a duas ferramentas e bloqueiam a operação quando há dúvida.

Vídeo de Maurício Yokoyama Issei, publicado em 10 de setembro de 2026 (6 min 13 s).
Assistir: https://www.youtube.com/watch?v=JSYL3Ax7A7o

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O problema

O caso é o roteamento de um agente de atendimento de um banco digital fictício. É uma demonstração simulada, uma validação de conceito [00:02].

Num banco, uma alucinação de IA não é só um texto errado: é um incidente de segurança e de conformidade [00:43].

Mandar um catálogo de 285 ferramentas direto no prompt faz o modelo perder o contexto no meio do caminho. O vídeo fala em latência de 4.000 milissegundos e custo inviável [01:25]. Esse valor não é o do benchmark, que aparece adiante.

## Camadas em volta do modelo

A solução é um *harness* determinístico em camadas. O modelo de linguagem fica dentro de uma estrutura de regras e só entra no fim, depois que as camadas anteriores identificaram a intenção [01:51].

## Primeira camada: rota rápida

Um modelo local e leve responde ao que é simples, como um bom-dia ou uma dúvida frequente. A pergunta não chega ao modelo de linguagem e se resolve em menos de 5 milissegundos [02:21].

Para decidir, a camada usa regressão logística com calibração de Platt. Isso transforma a pontuação bruta numa probabilidade calibrada e reduz o risco de mandar para a rota rápida o que não devia ir [02:57].

## Segunda camada: seleção de ferramentas

Quando a consulta é mais complexa, o sistema filtra o catálogo e deixa só as duas ferramentas principais [03:20].

Se há oito opções para obter a fatura, o colapso semântico agrupa as duplicatas numa única capacidade. O modelo recebe menos ruído [03:28].

## Terceira camada: guardas

A guarda de direção separa leitura de escrita. Se o cliente pergunta "qual é o meu e-mail?", a ferramenta de atualizar cadastro é bloqueada antes de qualquer execução [03:52].

Há também dois limites [04:18]: confiança acima de 0,75 no roteador e margem de 0,25 entre as ferramentas candidatas.

Se a situação for ambígua, o sistema bloqueia. É melhor se abster do que executar errado com confiança cega [04:34].

## Os resultados e o que eles medem

O vídeo relata queda de 92,6% na latência, de quase 3 segundos para cerca de 200 milissegundos, e economia de 77,8% no custo [04:57]. O código do repositório pede uma leitura mais cautelosa: as chamadas ao modelo são simuladas, com custo e latência ilustrativos. O vídeo e o README tratam os quase 3 segundos como tempo de resposta, mas o código e o relatório mostram que eles são a soma das 30 consultas. A latência também varia a cada execução: o relatório guardado registra queda de 89,6%.

Não houve nenhuma execução incorreta nesse teste [05:20]. O vídeo fala em segurança absoluta, mas o próprio repositório limita a aprovação ao benchmark do MVP. O resultado apoia o desenho da arquitetura e não prova o comportamento em produção.

## A tese

Um sistema de IA confiável tem pouca IA no caminho crítico. O modelo entra com o raciocínio na ponta, e a engenharia de software garante a proteção [05:40].

## Perguntas frequentes

### Por que não mandar todas as ferramentas para o modelo?

Porque, com um catálogo grande no prompt, o modelo perde contexto, e a latência e o custo sobem [01:25].

### O que acontece quando o sistema fica em dúvida?

Ele bloqueia a operação, em vez de executar uma ação que pode estar errada [04:34].

## Fontes

- [issei/case-agents](https://github.com/issei/case-agents): Repositório do estudo de caso, do mesmo autor do vídeo. Sustenta o catálogo de 285 ferramentas, as 30 consultas do benchmark, os limites de 0,75 e 0,25, as reduções de 92,6% na latência e 77,8% no custo e o rótulo de aprovação restrita ao benchmark do MVP.
- [reports/candidate_report.json](https://github.com/issei/case-agents/blob/main/reports/candidate_report.json): Relatório de uma execução do benchmark. Sustenta que os cerca de 2,7 segundos são o total das 30 consultas e que, nessa execução, a redução de latência foi de 89,6%.
- [common/mock_llm.py](https://github.com/issei/case-agents/blob/main/common/mock_llm.py): Código do mesmo repositório. Sustenta que as chamadas ao modelo de linguagem são simuladas e que os valores de custo e latência são ilustrativos.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Engenharia agêntica](https://mauricio.issei.com.br/temas/engenharia-agentica)

## Sobre o vídeo

Tratar um modelo de linguagem (LLM) como o sistema completo é um dos erros de arquitetura mais comuns na IA aplicada. Em cenários simulados de atendimento bancário, enviar todas as requisições e centenas de ferramentas diretamente ao LLM gera latências elevadas, desperdício de tokens e riscos de execução inadequada por perda de contexto (*lost-in-the-middle*).

Neste vídeo, exploramos o estudo de caso **"Case Agents"**, uma demonstração teórica e simulada criada para validar o processo de desenvolvimento de um **Harness Determinístico em Camadas**. A partir do princípio da **Engenharia da Confiança** (*"A capacidade vem do modelo; a confiança vem da engenharia"*), analisamos como uma estrutura de triagem e guardas de segurança pré-execução valida a arquitetura de roteamento antes do acionamento de modelos mais complexos.

---

### 📌 O que você vai aprender neste vídeo:
* **O Desafio do Catálogo Extenso:** Por que injetar centenas de ferramentas no prompt reduz a precisão da seleção e infla custos de inferência.
* **Camada 1 — Query Router Local:** Como classificar intenções em menos de 5 ms através de um modelo leve (TF-IDF + Regressão Logística) calibrado por *Platt scaling*.
* **Camada 2 — Tool Retriever & Taxonomia:** Como organizar ferramentas em capacidades canônicas e colapsar duplicatas semânticas para recuperar o Top-2 relevante.
* **Camada 3 — Guardas de Direção e Segurança:** Como a verificação semântica de intenção (Leitura vs. Escrita) evita que uma simples consulta execute uma alteração cadastral indevida.
* **Validação do Processo Agêntico:** Como o benchmark do MVP demonstrou a eficácia do Harness na contenção do "Crash Silencioso" em um ambiente controlado de testes.

---

### 📊 Resultados Medidos no Benchmark do MVP:
* **Acurácia do Router:** 100.0%
* **Hit Rate@2 do Retriever:** 100.0%
* **Redução de Custo Medida:** 77,8% (vs. baseline sempre-LLM)
* **Redução de Latência:** ~92,6%
* **Execuções Incorretas no Dataset de Teste:** 0
*(Nota: Resultados restritos ao benchmark simulado do MVP).*

---

### 🔗 Links e Documentação de Referência:

* 🌐 **Artigo Explicativo e Apresentação do Case no Site:**
  https://mauricio.issei.com.br/case-agents.html

* 💻 **Repositório do Projeto no GitHub:**
  https://github.com/issei/case-agents

* 📜 **Especificação Técnica Consolidada (Spec-Driven Development):**
  https://github.com/issei/case-agents/blob/main/specification/Especifica%C3%A7%C3%A3o.MD

* 📦 **Manifesto de Empacotamento de Produção (APM.yml):**
  https://github.com/issei/case-agents/blob/main/APM.yml

* 📈 **Relatório de Avaliação do Benchmark (candidate_report.json):**
  https://github.com/issei/case-agents/blob/main/reports/candidate_report.json

#### 🏛 Architecture Decision Records (ADRs):
* **ADR-001 (Normalização Textual Canônica):** https://github.com/issei/case-agents/blob/main/docs/adr/0001-normalizacao-textual-canonica.md
* **ADR-002 (Classificador Lexical & Query Router):** https://github.com/issei/case-agents/blob/main/docs/adr/0002-classificador-lexical-query-routing.md
* **ADR-003 (Ranking Determinístico & Tool Retrieval):** https://github.com/issei/case-agents/blob/main/docs/adr/0003-ranking-deterministico-tool-retrieval.md
* **ADR-004 (Harness de Avaliação & Economia):** https://github.com/issei/case-agents/blob/main/docs/adr/0004-harness-avaliacao-metricas-economia.md
* **ADR-005 (Alinhamento APM & OmniRoute Gateway):** https://github.com/issei/case-agents/blob/main/docs/adr/0005-alinhamento-apm-e-omniroute-gateway.md
* **ADR-006 (Taxonomia de Capacidades & Colapso de Duplicatas):** https://github.com/issei/case-agents/blob/main/docs/adr/0006-taxonomia-de-capacidades-e-colapso-de-duplicatas.md
* **ADR-007 (Calibração de Probabilidade & Guarda de Margem):** https://github.com/issei/case-agents/blob/main/docs/adr/0007-calibracao-de-probabilidade-e-guarda-de-margem.md
* **ADR-008 (Guarda de Direção Leitura/Escrita):** https://github.com/issei/case-agents/blob/main/docs/adr/0008-guarda-de-direcao-leitura-escrita.md

#### 📚 Base de Conhecimento (OKF Agent Memory):
* **Guia de Engenharia da Confiança:** https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-trust-engineering.md
* **Catálogo de Casos de Borda em PT-BR:** https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-edge-cases.md
* **Arquitetura de Transição (MVP para Produção - ISM v1.0):** https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-mvp-to-production.md
* **Eficiência de Contexto e Anti-Bloat:** https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-token-efficiency.md

## Transcrição

_Transcrição automática, não revisada._

[0:00] Olá, vamos direto ao ponto hoje. O que vamos explorar juntos é um estudo de caso prático, olhando de perto o cérebro de roteamento de uma agente de atendimento de um banco digital fictício. Essa é uma demonstração simulada, uma verdadeira validação de conceito para o desenvolvimento agêntico de ponta. O foco aqui é pura engenharia da confiança. Então, vamos analisar de forma clara, bem sóbria, as relações de causa e efeito que definem uma arquitetura de missão crítica. Afinal, em sistemas financeiros, confiança não é um bônus, é o alicerce de tudo. E aí surge a grande questão que guia a nossa análise. Como garantir zero alucinações? O problema que precisamos resolver tem uma relação estrita de causa e efeito. Em um banco, uma alucinação de inteligência artificial não é só um textinho gerado com erro, é um incidente grave de segurança e de conformidade. Então, como a gente estrutura um sistema para que esse risco de alucinação seja matematicamente mitigado antes mesmo de qualquer coisa ser executada?

[1:00] &gt;&gt; Para desmontar essa mecânica e entender como ela funciona, vamos passar rapidinho por essas seis etapas, desde o risco inicial até chegarmos na prova concreta da engenharia da confiança. Começando pelo nosso primeiro ponto, o risco real da abordagem direta e a sua ineficiência estrutural. Aqui a gente vê claramente a tensão central deste estudo. Confiar apenas em um grande modelo de linguagem para rotear decisões é pedir para ter vulnerabilidades severas. Pensa bem, se a gente injetar um catálogo com 285 ferramentas direto no prompt de uma vez só, o efeito imediato é que o modelo perde o contexto no meio do caminho. A consequência prática disso? Uma latência insustentável de 4.000 milissegundos e um custo financeiro simplesmente inviável para o negócio. &gt;&gt; E é exatamente diagnosticar esse problema que nos leva à nossa solução na seção dois, a máquina da confiança. &gt;&gt; O segredo aqui não é o LLM em si, mas a estrutura ao redor dele. Estamos falando de um harness determinístico em camadas. Em vez de

[2:02] achar que o modelo é o sistema inteiro, essa arquitetura coloca o LLM dentro de uma gaiola de regras bem restrita. Ele só entra em cena lá no finalzinho, na quarta etapa, e apenas depois que as camadas anteriores já garantiram a precisão matemática da intenção do usuário. Vamos dar um zoom na primeira dessas camadas de defesa, o roteamento de queries. Olha que interessante como funciona essa linha de frente que chamamos de fast path. É um modelo de inferência local muito leve que pega coisas simples, tipo um bom dia ou uma dúvida frequente básica, e resolve na hora. Causa e efeito diretos. A query é simples? O sistema processa localmente, contorna o LLM totalmente e corta os custos de API. Tudo isso em menos de 5 milissegundos. Mas para essa rota rápida tomar decisões sem colocar nada em risco, ela não pode operar na base do eu acho. A arquitetura exige probabilidade clínica. Por isso não usamos apenas uma distância geométrica bruta. O sistema aplica regressão logística com escalonamento

[3:02] Platt estrito. Traduzindo, isso nos dá uma probabilidade matemática real e calibrada. É isso que blinda o sistema contra o envio de falsos positivos para rota rápida. Certo, mas e se a consulta for complexa? Aí avançamos para a etapa quatro, a seleção de ferramentas. Quando o roteador identifica que a query precisa de mais robustez, a arquitetura filtra aquele catálogo gigante para deixar apenas as duas ferramentas principais. Digamos que existam oito opções diferentes só para obter fatura. O sistema usa o colapso semântico e agrupa essas duplicatas em uma única capacidade. Com esse filtro rigoroso, o LLM finalmente recebe o contexto, mas recebe só o sinal purificado, sem nenhum ruído que poderia causar uma alucinação. Chegamos agora na camada que talvez seja a mais crítica para compliance, as guardas de segurança. Esta tabela ilustra a guarda de direção e é causa e efeito na veia. Estruturalmente, uma consulta de leitura nunca, sob hipótese alguma, deve acionar uma ferramenta de

[4:02] escrita. Se a intenção identificada é apenas "Qual é o meu e-mail?", tentar usar a ferramenta de atualizar cadastro é uma falha de segurança grave. A guarda impõe essa restrição semântica e bloqueia a operação antes mesmo de qualquer tentativa de execução. E além da direcionalidade, temos essas métricas de margem. O roteador precisa de uma confiança acima de 0.75 e deve haver uma margem de segurança de 0.25 entre as ferramentas candidatas. Por que tanta exigência? Porque depender apenas da autocorreção do LLM é arriscado demais em um cenário bancário. Se a situação for ambígua e os números baterem na trave, o sistema bloqueia tudo. É muito melhor uma abstenção matemática segura do que uma execução incorreta feita com confiança cega. Por fim, vamos olhar para a seção seis. Como tudo isso se traduz nos dados de engenharia da confiança? Os dados deste benchmark são bem clínicos e provam o ponto da arquitetura. Quando saímos daquela chamada direta para o modelo e adotamos essa estrutura em camadas, a latência despenca incríveis 92,6%.

[5:05] O tempo de resposta, que era de quase 3 segundos inteiros, cai para a casa dos 200 milissegundos. É uma mudança de patamar. E do lado dos negócios, o impacto é de 77,8% de economia direta de custos. Mas a métrica mais importante de todas durante essa validação inicial não foi o dinheiro salvo, foi o fato de que tivemos zero execuções incorretas, nenhuma. Toda query foi resolvida e protegida antes da execução, provando que é perfeitamente possível aliar redução extrema de custo com segurança absoluta, desde que a arquitetura cause esse efeito. E isso nos leva à tese central de todo esse estudo de caso. Um sistema de inteligência artificial confiável tem, na verdade, muito pouca IA operando no seu caminho crítico. O modelo linguístico entra com raciocínio lá na ponta, mas a engenharia de software pura e rigorosa que garante a proteção de ponta a ponta. Fica então a provocação para todos nós que acompanhamos esse mercado. Quão rápido as operações de missão crítica corporativas precisarão fazer essa transição para arquiteturas determinísticas para se manterem não

[6:05] apenas viáveis financeiramente, mas fundamentalmente seguras.
