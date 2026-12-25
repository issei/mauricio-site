---
id: UzAft6Vtytw
slug: como-o-reef-treina-agentes-de-ia-autonomos-em-tempo-real
status: publicado
temas:
  - engenharia-agentica
resumo: "O vídeo explica o Reef, infraestrutura de código aberto para agentes que melhoram com o uso: o agente como modelo mais harness, o ciclo servir, observar, crescer e consolidar, o treino dos pesos com GPU, a evolução do harness sem GPU local, as receitas prontas e a publicação de versões sem parar o serviço."
fontes:
  - url: https://github.com/Human-Agent-Society/reef
    titulo: "Human-Agent-Society/reef"
    sustenta: "Repositório do projeto (licença Apache-2.0). Sustenta que o Reef se apresenta como infraestrutura para agentes que se aperfeiçoam continuamente, um ciclo de quatro passos (no README atual: inferência, amostragem, treino e avaliação), os dois caminhos de aprendizado (treino de pesos com GPU própria, com Slime e SGLang, ou pelo serviço Tinker; otimização do harness com um endpoint de modelo, tarefas e um avaliador, sem GPU local) e as receitas SAO, TTT-Discover e GEPA."
    verificada: true
  - url: https://reefinfra.ai/docs/
    titulo: "Reef — documentação"
    sustenta: "Documentação oficial. Sustenta o Reef como servidor entre o agente e o modelo, que registra as chamadas e o feedback, treina uma nova versão do modelo ou do harness e a serve no mesmo endpoint; a definição de harness como o código, os prompts, as regras, as skills e as ferramentas que executam a tarefa. O guia Use Reef, da mesma documentação, sustenta a guarda de toda versão como artefato, o que permite voltar a uma anterior."
    verificada: true
  - url: https://arxiv.org/abs/2607.07508
    titulo: "Single-Rollout Asynchronous Optimization for Agentic Reinforcement Learning"
    sustenta: "Artigo de Hou et al. (julho de 2026). Sustenta o SAO, que troca a amostragem em grupo por uma única execução por prompt."
    verificada: true
  - url: https://arxiv.org/abs/2601.16175
    titulo: "Learning to Discover at Test Time"
    sustenta: "Artigo de Yuksekgonul et al. (janeiro de 2026). Sustenta o TTT-Discover, treino em tempo de teste para descoberta em problemas difíceis."
    verificada: true
  - url: https://arxiv.org/abs/2603.10165
    titulo: "OpenClaw-RL: Train Any Agent Simply by Talking"
    sustenta: "Artigo de Wang et al. (março de 2026). Sustenta que o OpenClaw-RL faz o agente melhorar só por ser usado, a partir das respostas, correções e feedback dos usuários."
    verificada: true
revisado_por: "processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei"
revisado_em: 2026-12-25
youtube:
  titulo: Como o Reef Treina Agentes de IA Autônomos em Tempo Real!
  publicado_em: 2026-09-11
  duracao: PT7M24S
  descricao: |-
    O **Reef** é uma infraestrutura *open-source* de aprendizado contínuo desenvolvida para permitir que agentes de IA evoluam constantemente a partir de suas próprias interações e feedbacks de usuários. 

    Neste vídeo explicativo, detalhamos a arquitetura do Reef e mostramos como ele conecta o ciclo de servir inferências, registrar interações, treinar atualizações e implantar novas versões do agente sem interromper o serviço live.

    ---

    ### 📌 O que você vai aprender neste vídeo:

    * **O Core Loop do Reef:** Entenda as 4 etapas do ciclo contínuo — **Serve** (servir a requisição e gerar um recibo único), **Observe** (associar feedback ao registro), **Grow** (gerar atualizações de pesos ou harness) e **Commit** (avaliar e publicar a nova versão).
    * **Evolução de Pesos vs. Otimização do Harness:** Como o Reef permite tanto o treino direto de pesos do modelo (usando Ray e Slime com GPU) quanto a evolução de prompts, regras e habilidades (*skills*) sem necessidade de GPUs locais.
    * **Receitas Nativas de Aprendizado:** Conheça métodos integrados como **SAO** (Single-Rollout Asynchronous Optimization), **TTT-Discover**, **OpenClaw-RL**, **SkillClaw** e **GEPA**.
    * **Controle de Versão e Rollback:** Como a cadeia de *releases* mantém o histórico imutável do agente e garante fidelidade de versão a cada requisição.

    ---

    ### ⏱️ Capítulos / Timestamps sugeridos:
    * `00:00` - Introdução: O Desafio dos Agentes Estáticos
    * `01:15` - O que é o Reef e a Infraestrutura de Autoaperfeiçoamento
    * `03:00` - O Ciclo Principal (*Core Loop*): Serve, Observe, Grow & Commit
    * `05:45` - Evolução de Pesos vs. Evolução de Harness
    * `08:30` - Principais Receitas de Treinamento (SAO, TTT-Discover, OpenClaw-RL)
    * `11:10` - Versionamento e Implantação Contínua em Produção
    * `13:00` - Conclusão e Próximos Passos

    ---

    ### 🔗 Fontes e Referências Oficiais:

    * 💻 **Repositório do Projeto no GitHub:** [Human-Agent-Society/reef](https://github.com/Human-Agent-Society/reef)
    * 📖 **Documentação Oficial do Reef:** [reefinfra.ai/docs](https://reefinfra.ai/docs/)
    * 🔄 **Detalhes do Core Loop:** [Reef Core Loop Docs](https://reefinfra.ai/docs/getting-started/core-loop/)
    * 📄 **Artigo Científico — SAO (Single-Rollout Asynchronous Optimization):** [arXiv:2607.07508](https://arxiv.org/abs/2607.07508)
    * 📄 **Artigo Científico — TTT-Discover:** [arXiv:2601.16175](https://arxiv.org/abs/2601.16175)
    * 📄 **Artigo Científico — OpenClaw-RL:** [arXiv:2603.10165](https://arxiv.org/abs/2603.10165)

    ---

    👍 **Gostou do vídeo?** Deixe seu **Like**, **Inscreva-se** no canal e ative o sininho para não perder os próximos tutoriais sobre IA autônoma e arquitetura de agentes!

    #AIAgents #ArtificialIntelligence #MachineLearning #Reef #ContinualLearning #OpenSource #DeepLearning #LLM
  miniatura: https://i.ytimg.com/vi/UzAft6Vtytw/maxresdefault.jpg
  visualizacoes: 21
  playlists: []
  legenda: automatica
  links_descricao:
    - https://github.com/Human-Agent-Society/reef
    - https://reefinfra.ai/docs/
    - https://reefinfra.ai/docs/getting-started/core-loop/
    - https://arxiv.org/abs/2607.07508
    - https://arxiv.org/abs/2601.16175
    - https://arxiv.org/abs/2603.10165
  coletado_em: 2026-11-07T22:16:07Z
---
## Agentes que melhoram a cada execução

O vídeo explica como o Reef treina agentes de IA que não são estáticos: evoluem e aprendem com o tempo [00:00]. O roteiro tem cinco partes: o que é o Reef, o ciclo principal de aprendizado, o treino dos pesos do modelo, a evolução do harness e o lançamento contínuo [00:21].

## O que é o Reef

Segundo o vídeo, o Reef é a primeira infraestrutura de código aberto focada em unificar esse ciclo [00:45]. O repositório do projeto hoje se descreve sem a palavra "primeira". O Reef une num fluxo contínuo a inferência do agente, o recebimento de feedback, o aprendizado e a entrega da nova versão [00:42].

No Reef, o agente não é só o modelo de linguagem: é o sistema completo [01:03]. Ele tem duas partes [01:03]:

- O modelo, com os pesos da rede neural [01:03].
- O harness: o ciclo de controle, as ferramentas, as regras e os prompts [01:03].

Essa divisão explica como o aprendizado acontece [01:25].

## O ciclo principal

Tudo gira em torno de quatro passos: servir, observar, crescer e consolidar (*commit*) [01:45]. O README atual do projeto dá outros nomes aos passos. O vídeo usa a analogia de uma escola [02:03]:

1. Servir é o aluno fazendo a prova: o agente atende a requisição, e o sistema grava a interação como se emitisse um recibo [02:08].
2. Observar é o professor corrigindo: o sistema recebe o feedback, de uma pessoa ou de uma validação automática, e o associa ao recibo [02:08].
3. Crescer é o aluno estudando onde errou: o Reef usa os dados com nota para gerar uma atualização do sistema [02:29].
4. Consolidar é o teste final: o sistema avalia a atualização e, se ela for aprovada, publica a nova versão [02:29].

O aprendizado segue dois caminhos, um para cada parte do agente [02:50]. Segundo o vídeo, o treino dos pesos do modelo exige GPU [02:50]. A documentação atual oferece uma alternativa para máquinas sem GPU: o serviço Tinker, usado com uma chave de API. A evolução do harness não precisa de GPU local: usa modelos hospedados para atualizar as habilidades e os prompts [03:11].

## Treinar os pesos

Em vez de bases de dados estáticas, o que alimenta o otimizador é o tráfego real, o feedback que acabou de chegar [03:33]. O Reef orquestra uma infraestrutura com GPU, integrada ao Slime, para atualizar os pesos com a experiência do próprio agente [03:33].

Há receitas prontas [03:55]:

- SAO: aprende com execuções individuais que receberam nota [03:55].
- TTT-Discover: treina com tentativas repetidas na mesma tarefa difícil [03:55].
- OpenClaw-RL: aprende com as conversas do agente, sem relatório manual [03:55].

## Evoluir o harness

Se faltar GPU, ou se a intenção for mudar o ambiente e não o modelo, o caminho é o harness [04:15]. Segundo o vídeo, um propositor olha o histórico de erros e sugere mudanças nas regras ou nas habilidades do agente [04:32]. Depois, um avaliador roda episódios simulados em ambientes isolados e descartáveis, para ver se a mudança melhora a pontuação antes de aprová-la [04:36].

O harness também tem receitas [04:57]. Segundo o vídeo, o SkillClaw usa os erros operacionais para melhorar as ferramentas do agente [04:57]; essa receita não aparece mais no menu atual da documentação. O GEPA examina pontuações e transcrições para otimizar as instruções e os prompts [04:57]. Tudo isso usa APIs de modelos comuns, sem cluster de GPU local [05:18].

## Lançamento e melhoria contínua

Segundo o vídeo, os quatro passos correspondem a pacotes do software, cada um responsável por uma etapa [05:38].

As versões aceitas entram no serviço sem tempo de parada: o agente continua respondendo, e as requisições seguintes usam a versão nova [06:00]. Segundo o vídeo, uma interação que começou na versão antiga termina nela, para não quebrar o contexto [06:21]. A documentação diz que o Reef guarda toda versão como artefato, o que permite voltar a uma anterior.

Segundo o vídeo, quem desenvolve controla o ritmo com modos de treinamento automático, manual e híbrido. Dá para deixar o sistema evoluir sozinho ou exigir que uma equipe revise e aprove antes de publicar [06:21].

A pergunta final: com essa infraestrutura aberta, quão rápido os agentes vão se aperfeiçoar sozinhos no mundo real [07:03]?

## Perguntas frequentes

### O que é o harness de um agente?

É tudo o que roda a tarefa em volta do modelo: o ciclo de controle, as ferramentas, as regras e os prompts. No Reef, o agente é o modelo mais o harness [01:03].

### Dá para usar o Reef sem GPU?

Sim, no caminho de evolução do harness. Ele usa modelos hospedados por API para mudar prompts, regras e habilidades, sem cluster de GPU local [03:11]. Para o treino dos pesos, a documentação atual oferece o serviço Tinker como alternativa à GPU própria.
