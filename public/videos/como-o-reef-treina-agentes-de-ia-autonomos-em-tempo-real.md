# Como o Reef Treina Agentes de IA Autônomos em Tempo Real!

O vídeo explica o Reef, infraestrutura de código aberto para agentes que melhoram com o uso: o agente como modelo mais harness, o ciclo servir, observar, crescer e consolidar, o treino dos pesos com GPU, a evolução do harness sem GPU local, as receitas prontas e a publicação de versões sem parar o serviço.

Vídeo de Maurício Yokoyama Issei, publicado em 11 de setembro de 2026 (7 min 24 s).
Assistir: https://www.youtube.com/watch?v=UzAft6Vtytw

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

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

## Fontes

- [Human-Agent-Society/reef](https://github.com/Human-Agent-Society/reef): Repositório do projeto (licença Apache-2.0). Sustenta que o Reef se apresenta como infraestrutura para agentes que se aperfeiçoam continuamente, um ciclo de quatro passos (no README atual: inferência, amostragem, treino e avaliação), os dois caminhos de aprendizado (treino de pesos com GPU própria, com Slime e SGLang, ou pelo serviço Tinker; otimização do harness com um endpoint de modelo, tarefas e um avaliador, sem GPU local) e as receitas SAO, TTT-Discover e GEPA.
- [Reef — documentação](https://reefinfra.ai/docs/): Documentação oficial. Sustenta o Reef como servidor entre o agente e o modelo, que registra as chamadas e o feedback, treina uma nova versão do modelo ou do harness e a serve no mesmo endpoint; a definição de harness como o código, os prompts, as regras, as skills e as ferramentas que executam a tarefa. O guia Use Reef, da mesma documentação, sustenta a guarda de toda versão como artefato, o que permite voltar a uma anterior.
- [Single-Rollout Asynchronous Optimization for Agentic Reinforcement Learning](https://arxiv.org/abs/2607.07508): Artigo de Hou et al. (julho de 2026). Sustenta o SAO, que troca a amostragem em grupo por uma única execução por prompt.
- [Learning to Discover at Test Time](https://arxiv.org/abs/2601.16175): Artigo de Yuksekgonul et al. (janeiro de 2026). Sustenta o TTT-Discover, treino em tempo de teste para descoberta em problemas difíceis.
- [OpenClaw-RL: Train Any Agent Simply by Talking](https://arxiv.org/abs/2603.10165): Artigo de Wang et al. (março de 2026). Sustenta que o OpenClaw-RL faz o agente melhorar só por ser usado, a partir das respostas, correções e feedback dos usuários.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 25 de dezembro de 2026.

Assuntos: [Engenharia agêntica](https://mauricio.issei.com.br/temas/engenharia-agentica)

## Sobre o vídeo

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

## Transcrição

_Transcrição automática, não revisada._

[0:00] E aí, pessoal? Hoje vamos destrinchar um negócio absurdamente fascinante. Como exatamente o RIF treina agentes de inteligência artificial. Para quem já se perguntou como é possível criar sistemas que não são estáticos, mas que realmente evoluem e aprendem sozinhos com passar tempo, nosso mergulho de hoje é o lugar certo. Nossa rota para essa análise é super direta. Primeiro, o que é o reif? Depois, o ciclo principal de aprendizado, como treinar os pesos do modelo, a evolução do harness do agente e para fechar, lançamento e melhoria contínua. Bora lá. Começando pela sessão um, o que é o reif? Afinal, qual é o gargalo exato que essa ferramenta promete resolver no ecossistema de machine e learning que a gente conhece? Agentes que melhoram a cada execução. Essa frase resume a alma do negócio. O RIF chega como a primeira infraestrutura de código aberto focada explicitamente em unificar as coisas. A inferência do agente, o recebimento de feedback, o aprendizado em si e a entrega da nova

[1:00] versão. Tudo isso rolando num fluxo contínuo, sem parar. Mas o que é um agente sobre essa ótica? Não é só o modelo de linguagem rodando solto num servidor, não é o sistema completo. No reef, o agente é definido como a soma do modelo com o que eles chamam de harness. O modelo entrega os pesos neurais, os comportamentos. Já o harness é o loop de controle, as ferramentas disponíveis, as regras, os prontes. Ter essa divisão clara é o pulo do gato para entender como o aprendizado acontece daqui paraa frente. E isso nos leva à sessão dois, o ciclo principal de aprendizado. Vamos entender o modelo mental de como o RIF pega interaçãozinha do dia a dia e transforma em evolução de verdade. Tudo gira em torno de quatro passos bem diretos, que são a espinha dorsal da arquitetura. Servir, observar, crescer e consolidar. Também chamado de comit. É esse motorzinho girando constantemente que garante que a experiência do mundo real vire conhecimento novo em produção.

[2:03] Vamos usar a analogia de uma escola. A fase serve ou servir é o aluno fazendo a prova. O agente atende a uma requisição e atua enquanto o sistema grava essa interação silenciosamente como se emitisse um recibo. Aí entra a fase observe, que é basicamente o professor corrigindo a prova. O sistema recebe um feedback, seja uma nota humana, uma validação de código automática e cruza isso com aquele recibo gravado lá atrás. Seguindo na escola, a etapa grow, o crescer, é o aluno pegando a prova corrigida e estudando a fundo onde errou. O RIF pega esses dados já pontuados e gera uma atualização matemática real do sistema. E para fechar, o commit é o teste final para provar que o aluno melhorou de verdade. O sistema testa a atualização e se validada a nova versão vai pro ar oficialmente. Agora a coisa fica interessante. Lembra que a gente é modelo mais harness? Pois é. O aprendizado se divide nesses dois caminhos. Do um lado temos o treinamento

[3:03] dos pesos do modelo que exige GPU pesada integra com Ray Slime e muda a biologia da rede. Do outro lado temos a evolução do Horness. A sacada aqui nenhuma GPU é necessária. O RIF usa modelos hospedados para atualizar as habilidades e os prompites ativamente. É genial e super acessível. Vamos mergulhar no primeiro caminho. A sessão três, treinando pesos do modelo. Como a rede neural profunda muda na prática nesse fluxo? Aqui, em vez de depender daqueles bancos de dados estáticos gigantes do passado, o que alimenta o otimizador é o tráfego ao vivo, o feedback que acabou de chegar. O Ref orquestra toda uma infraestrutura compatível com GPU, conversando direto com Ruslime para reescrever os pesos neurais na hora, usando a própria vivência do agente. E eles entregam receitas prontas para facilitar isso. Tem o SA, que aprende direto de execuções individuais que receberam uma nota. Tem o TTT Discover que treina repetindo tentativas na mesma tarefa até

[4:05] acertar. E tem o OpenCla RL, que é incrível. Ele aprende organicamente, só analisando as conversas do agente, sem precisar de relatórios manuais. A I ganhou uma autonomia absurda para prender, independentemente do tipo de sinal do ambiente. Mas e se faltar GPU? Ou se a intenção for mudar o ambiente e não o cérebro interno? Aí mudamos de trilho e entramos na sessão quatro, evoluindo o harness do agente. A engenharia disso é muito esperta. O sistema introduz um propositor que olha o histórico de erros e sugere mudanças estruturais nas regras ou nas habilidades do agente. Depois vem o avaliador que pega essa ideia e roda episódios simulados totalmente isolados em ambientes descartáveis. Ele testa massivamente para ver se a mudança melhora ou piora a pontuação geral antes de aprovar. Assim como no modelo, a evolução do harness tem suas próprias receitas prontas. O skill claw foca nos erros operacionais e usa isso para lapidar as ferramentas do agente. Já o

[5:06] JEPA é puramente reflexivo. Ele examina pontuações e transcrições inteiras para otimizar as instruções e promptes iniciais. E vale repetir a parte mais legal. Tudo isso acontece chamando APIs de linguagem normais. Zero necessidade de cluster de GPU local pro treinamento. Muda o jogo completamente. Chegando na nossa reta final, a sessão CCO, lançamento e melhoria contínua. Como o RIF pega esse aprendizado todo validado e joga no mundo real com segurança? É muito bacana ver a teoria virando código. Aqueles quatro passos básicos, eles são os pacotes do software. O servir acontece no pacote RIF/rtime. O arquivamento do observar fica no RIF/records. A matemática pesada do crescer está no RIF Train. E a publicação da melhoria, o commit é responsabilidade do RIF/Atifact. É um ecossistema organizado com uma clareza impressionante. E essa etapa de consolidação tem uma entrega super

[6:07] fluida. As versões recém- aceitas entram a quente no motor de serviço, sem downtime, ou seja, o agente não cai nunca e continua respondendo normalmente. As atualizações sobem via API e o sistema garante a fidelidade. Se uma interação começou na versão antiga, ela termina na antiga para não quebrar a memória do contexto no meio do caminho. Claro que é preciso ter o pé no freio quando necessário. Quem desenvolve pode controlar o ritmo das atualizações com diferentes modos de treinamento: automático, manual e híbrido. Dá para deixar o sistema rodando 100% autônomo e evoluindo sozinho no modo alto ou segurar as pontas no manual para que uma equipe revise e aproveia antes de ir pro ar. Controle total na mão do desenvolvedor. E chegamos ao fim do nosso mapeamento. Com toda essa infraestrutura unificada de aprendizado contínuo, aberta e disponível, vários gargalos logísticos desapareceram, o que deixa uma grande pulga atrás da orelha. Com essas ferramentas na mesa, quão rápido vamos ver agentes de IA no mundo

[7:07] real alcançando um autoaperfeiçoamento de verdade, operando sozinhos. A porta tá escancarada e a resposta certamente vai moldar os próximos anos da tecnologia. Fica aí o pensamento.
