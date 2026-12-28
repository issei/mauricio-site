---
id: JSYL3Ax7A7o
slug: a-maquina-da-confianca-estudo-de-caso-em-desenvolvimento
status: publicado
temas:
  - engenharia-agentica
resumo: "Estudo de caso simulado sobre o roteamento de um agente de atendimento de um banco fictício. Em vez de mandar tudo ao modelo de linguagem, camadas determinísticas filtram a pergunta, reduzem o catálogo a duas ferramentas e bloqueiam a operação quando há dúvida."
fontes:
  - url: https://github.com/issei/case-agents
    titulo: "issei/case-agents"
    sustenta: "Repositório do estudo de caso, do mesmo autor do vídeo. Sustenta o catálogo de 285 ferramentas, as 30 consultas do benchmark, os limites de 0,75 e 0,25, as reduções de 92,6% na latência e 77,8% no custo e o rótulo de aprovação restrita ao benchmark do MVP."
    verificada: true
  - url: https://github.com/issei/case-agents/blob/main/reports/candidate_report.json
    titulo: "reports/candidate_report.json"
    sustenta: "Relatório de uma execução do benchmark. Sustenta que os cerca de 2,7 segundos são o total das 30 consultas e que, nessa execução, a redução de latência foi de 89,6%."
    verificada: true
  - url: https://github.com/issei/case-agents/blob/main/common/mock_llm.py
    titulo: "common/mock_llm.py"
    sustenta: "Código do mesmo repositório. Sustenta que as chamadas ao modelo de linguagem são simuladas e que os valores de custo e latência são ilustrativos."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-28
youtube:
  titulo: "A Máquina da Confiança: Estudo de Caso em Desenvolvimento Agêntico Bancário"
  publicado_em: 2026-09-10
  duracao: PT6M13S
  descricao: |-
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
  miniatura: https://i.ytimg.com/vi/JSYL3Ax7A7o/maxresdefault.jpg
  visualizacoes: 8
  playlists: []
  legenda: automatica
  links_descricao:
    - https://mauricio.issei.com.br/case-agents.html
    - https://github.com/issei/case-agents
    - https://github.com/issei/case-agents/blob/main/specification/Especifica%C3%A7%C3%A3o.MD
    - https://github.com/issei/case-agents/blob/main/APM.yml
    - https://github.com/issei/case-agents/blob/main/reports/candidate_report.json
    - https://github.com/issei/case-agents/blob/main/docs/adr/0001-normalizacao-textual-canonica.md
    - https://github.com/issei/case-agents/blob/main/docs/adr/0002-classificador-lexical-query-routing.md
    - https://github.com/issei/case-agents/blob/main/docs/adr/0003-ranking-deterministico-tool-retrieval.md
    - https://github.com/issei/case-agents/blob/main/docs/adr/0004-harness-avaliacao-metricas-economia.md
    - https://github.com/issei/case-agents/blob/main/docs/adr/0005-alinhamento-apm-e-omniroute-gateway.md
    - https://github.com/issei/case-agents/blob/main/docs/adr/0006-taxonomia-de-capacidades-e-colapso-de-duplicatas.md
    - https://github.com/issei/case-agents/blob/main/docs/adr/0007-calibracao-de-probabilidade-e-guarda-de-margem.md
    - https://github.com/issei/case-agents/blob/main/docs/adr/0008-guarda-de-direcao-leitura-escrita.md
    - https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-trust-engineering.md
    - https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-edge-cases.md
    - https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-mvp-to-production.md
    - https://github.com/issei/case-agents/blob/main/docs/knowledge/kb-token-efficiency.md
  coletado_em: 2026-11-07T22:16:07Z
---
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
