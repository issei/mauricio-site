# Métricas DORA: O que são, quais são e como medir a performance de engenharia e DevOps

O vídeo explica as métricas DORA, criadas a partir da pesquisa de Nicole Forsgren, Jez Humble e Gene Kim para medir a entrega de software com dados. Mostra as métricas de velocidade e de estabilidade, o efeito da IA no relatório de 2024, o uso em dados e segurança, e as armadilhas da medição, como a lei de Goodhart e o ranking de pessoas.

Vídeo de Maurício Yokoyama Issei, publicado em 12 de dezembro de 2026 (9 min 2 s).
Assistir: https://www.youtube.com/watch?v=dObtR9gEjcs

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## O dilema entre velocidade e estabilidade

O vídeo apresenta as métricas DORA como uma resposta baseada em dados para um dilema antigo da engenharia de software [00:06]. Elas vêm da pesquisa de Nicole Forsgren, Jez Humble e Gene Kim e trocam o achismo por dados concretos sobre as entregas [00:15].

O dilema é escolher entre acelerar, com risco de quebrar a produção, ou ir com tanta calma que a inovação para [00:55]. Os dois extremos são perigosos [01:12]:

- velocidade sem estabilidade leva a burnout, erros em cadeia e uma cultura de "apagar incêndio" [01:17];
- estabilidade sem agilidade destrói a competitividade da empresa [01:28].

A pesquisa reformula a pergunta: queremos construir software melhor de forma rápida, ou software pior de forma lenta [01:37]? Dito assim, a resposta parece óbvia [01:43].

## As métricas e a ponte entre vazão e instabilidade

O modelo DORA divide o desempenho em dois grupos: velocidade e qualidade [01:56]. O livro *Accelerate*, de 2018, trazia quatro métricas-chave [02:02]. Em 2021, a pesquisa acrescentou uma quinta, a confiabilidade, que mede a saúde e a disponibilidade do sistema [02:10]. O relatório de 2021 explica que a confiabilidade amplia a antiga medida de disponibilidade e inclui latência, desempenho e escalabilidade. O ponto das equipes de alto desempenho é equilibrar os indicadores [02:15].

As quatro métricas-chave, como o vídeo as descreve [02:22]:

- **Frequência de implantação**: quantas vezes o código vai para produção com sucesso. Equipes de elite fazem várias implantações por dia [02:24]. Isso não é imprudência: indica um pipeline automatizado maduro, que lança pedaços menores de código e reduz o risco de cada entrega [02:38].
- **Tempo de ciclo de mudanças** (*lead time for changes*): o tempo entre o código consolidado no repositório e o código rodando em produção [02:49]. Com revisões simples e testes automatizados de ponta a ponta, as equipes de ponta ficam abaixo de uma hora [03:00].
- **Taxa de falha de mudança**: a porcentagem de implantações que degradam o serviço e exigem correção imediata [03:14]. As equipes de elite ficam entre 0% e 15%, com testes automatizados rigorosos e implantações graduais [03:29].
- **Tempo para restaurar o serviço**: quanto tempo a equipe leva para se recuperar de um incidente em produção [03:41]. Ficar abaixo de uma hora exige arquiteturas resilientes, monitoramento e alertas precisos [03:48].

Os valores de elite do vídeo (várias implantações por dia, menos de uma hora de ciclo e de restauração, 0% a 15% de falha) são os da tabela do relatório de 2021 [03:29]. Relatórios de anos diferentes usam faixas diferentes; por isso, vale citar o ano da faixa usada.

O guia atual do DORA já trabalha com cinco métricas de entrega, como a descrição do vídeo menciona: tempo de ciclo, frequência de implantação, tempo de recuperação de implantação com falha, taxa de falha de mudança e taxa de retrabalho de implantação (*deployment rework rate*) [01:56]. O guia separa as cinco em dois grupos: vazão (*throughput*) e instabilidade.

## O impacto da IA no relatório de 2024

O relatório DORA de 2024 traz um dado marcante: mais de 75% das pessoas pesquisadas já usam IA nas tarefas diárias [04:11]. O vídeo liga esse uso a melhoras na qualidade da documentação e na velocidade de revisão de código [04:20]. O anúncio do relatório dá os números: para 25% a mais de adoção de IA, a qualidade da documentação sobe 7,5% e a velocidade da revisão de código sobe 3,1%.

A reviravolta é a estabilidade. O vídeo cita uma queda de 7,2% na estabilidade das entregas [04:42]. O relatório trata esse número como uma estimativa associada ao aumento da adoção de IA, não como efeito medido de forma direta, e estima também uma queda de 1,5% na vazão. A leitura do vídeo é que o código passa a ser gerado mais rápido do que a validação humana e automatizada consegue absorver, o que cria um gargalo de instabilidade [04:48].

## Aplicações além do software tradicional

As métricas nasceram na engenharia de software, mas se adaptam a outras áreas [05:04]. Na engenharia de dados, a tradução é direta [05:14]:

- mudar um pipeline equivale a uma implantação [05:16];
- enviar um modelo quebrado é uma falha de mudança [05:18];
- uma execução noturna que falha e leva horas para voltar mede o tempo de recuperação [05:22].

Na segurança, as equipes adotam as métricas com um objetivo claro: garantir que as novas camadas de proteção não reduzam o ritmo do time principal [05:36]. A ideia é manter a agilidade e acompanhar a taxa de falhas ligadas a brechas de segurança [05:50].

## Como implementar sem cair nas armadilhas

A coleta de dados deve ficar nas ferramentas que a equipe já usa, sem criar processos novos [06:05]. A contagem de implantações sai de ferramentas como GitHub Actions ou Jenkins; as taxas de falha e de recuperação saem de plataformas de incidentes como PagerDuty ou Datadog [06:15].

Com os registros reunidos num único armazém de dados, a análise fica prática [06:31]. O vídeo mostra um trecho de SQL que calcula a mediana do tempo de ciclo pela diferença entre o horário do commit e o da implantação [06:39].

O alerta principal é a lei de Goodhart: quando uma medida vira meta, deixa de ser uma boa medida [06:58]. A ideia vem do economista Charles Goodhart (1975); a frase nessa forma é da antropóloga Marilyn Strathern (1997). Dois exemplos de distorção [07:09]:

- equipes que fazem implantações irrelevantes só para inflar os números [07:09];
- rankings individuais de quem programa mais ou menos, que destroem a colaboração e a moral do time [07:15].

O guia do DORA vai na mesma linha: o objetivo é cada time melhorar o próprio desempenho ao longo do tempo, não competir com outros times [07:23]. Jacob Kaplan-Moss acrescenta que metas definidas cedo demais atrapalham e que vale medir por um tempo antes de decidir o que é "bom".

Para fugir dessas armadilhas, o primeiro passo é uma linha de base [07:28]. O vídeo sugere medir o cenário atual por uma semana, sem julgar ninguém, para achar os gargalos técnicos antes de definir metas [07:32]. A medição serve para melhorar de forma contínua, não para punir erros [07:46].

## Além dos números

As métricas são a bússola, não o destino [07:53]. Os números no painel mostram a direção, mas não são o objetivo [08:03]. O sucesso aparece na operação: a equipe tem confiança para subir uma mudança em produção até numa sexta-feira à tarde [08:13], gasta menos tempo apagando incêndios e entrega com menos bugs, o que deixa clientes mais satisfeitos [08:19].

O vídeo fecha com uma pergunta para a liderança técnica: a forma como as métricas são aplicadas hoje sustenta uma cultura de melhoria contínua, ou só cria uma nova bateria de metas de vaidade [08:32]? A resposta honesta indica se a iniciativa de engenharia vai dar certo a longo prazo [08:47].

## Perguntas frequentes

### Quais são as métricas DORA?

As quatro métricas-chave são frequência de implantação, tempo de ciclo de mudanças, taxa de falha de mudança e tempo para restaurar o serviço [02:22]. Em 2021 a pesquisa acrescentou a confiabilidade [02:10]. O guia atual do DORA usa cinco métricas de entrega, incluindo a taxa de retrabalho de implantação.

### A IA melhora ou piora as entregas?

Segundo o relatório de 2024 citado no vídeo, as duas coisas: a adoção de IA aparece ligada a melhor documentação e revisão de código mais rápida, e também a uma queda estimada de 7,2% na estabilidade das entregas [04:33].

### Posso usar as métricas DORA para avaliar pessoas?

Não. O vídeo alerta que rankings individuais destroem a colaboração e a moral do time [07:15]. As métricas medem o time e servem para ele melhorar em relação a si mesmo.

## Fontes

- [DORA's software delivery performance metrics](https://dora.dev/guides/dora-metrics/): Guia oficial do DORA. Sustenta o modelo atual de cinco métricas (change lead time, deployment frequency, failed deployment recovery time, change fail rate e deployment rework rate), a divisão entre vazão (throughput) e instabilidade, o alerta da lei de Goodhart, a orientação de não competir com outros times e de começar por uma linha de base.
- [Announcing DORA 2021 Accelerate State of DevOps report](https://cloud.google.com/blog/products/devops-sre/announcing-dora-2021-accelerate-state-of-devops-report): Anúncio do relatório de 2021 no blog do Google Cloud. Sustenta a quinta métrica, a confiabilidade, que amplia a antiga medida de disponibilidade, e a queda do tempo de ciclo das equipes de elite de menos de um dia para menos de uma hora.
- [Accelerate State of DevOps 2021](https://dora.dev/publications/pdf/state-of-devops-2021.pdf): Relatório de 2021. Sustenta os valores das equipes de elite: implantação sob demanda (várias por dia), tempo de ciclo menor que uma hora, tempo para restaurar menor que uma hora e taxa de falha de mudança entre 0% e 15%.
- [Announcing the 2024 DORA report](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report): Anúncio do relatório de 2024 no blog do Google Cloud. Sustenta que mais de 75% das pessoas pesquisadas usam IA em ao menos uma tarefa diária, as melhoras associadas a 25% a mais de adoção (documentação +7,5%, revisão de código +3,1%) e as quedas estimadas de 1,5% na vazão e de 7,2% na estabilidade das entregas.
- [DevOps Research and Assessment](https://en.wikipedia.org/wiki/DevOps_Research_and_Assessment): Sustenta que o DORA foi fundado por Nicole Forsgren, Jez Humble e Gene Kim, hoje é parte do Google Cloud, e que o livro Accelerate é de 2018.
- [Métricas DORA: como medir o sucesso do Open DevOps](https://www.atlassian.com/br/devops/frameworks/dora-metrics): Sustenta as definições em português das quatro métricas e os limites de elite citados no vídeo: taxa de falha de 0 a 15% e restauração em até uma hora.
- [DORA Metrics Explained: A Complete Guide for Engineering Leaders](https://gitrank.dev/blog/dora-metrics-complete-guide-engineering-leaders): Sustenta as ferramentas que servem de origem dos dados: GitHub Actions e Jenkins para a frequência de implantação, PagerDuty e Datadog para falhas e recuperação.
- [DORA Metrics: DevOps Performance, Implementation & Benefits](https://talent500.com/blog/dora-metrics-devops-guide/): Sustenta o exemplo de SQL que calcula a mediana do tempo de ciclo pela diferença entre o horário do commit e o da implantação.
- [DORA Metrics For Data Pipelines](https://thomasnys.com/posts/dora-metrics-for-data-pipelines/): Sustenta a adaptação para engenharia de dados: mudança de pipeline é implantação, envio de modelo quebrado é falha de mudança e a execução noturna quebrada mede o tempo de recuperação.
- [DORA Metrics: the Right Answer to measuring engineering team performance](https://jacobian.org/2022/jun/17/dora-metrics/): Texto de Jacob Kaplan-Moss. Sustenta que as métricas DORA medem o time, que definir meta cedo demais atrapalha (lei de Goodhart) e que vale medir por um tempo antes de decidir o que é bom.
- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law): Sustenta a origem da lei em Charles Goodhart (1975) e a formulação popular de Marilyn Strathern (1997): quando uma medida vira meta, deixa de ser uma boa medida.

Revisado por Maurício Yokoyama Issei em 12 de dezembro de 2026.

Assuntos: [Cloud e confiabilidade](https://mauricio.issei.com.br/temas/cloud-e-confiabilidade), [Gestão e estratégia](https://mauricio.issei.com.br/temas/gestao-e-estrategia)

## Sobre o vídeo

Quer saber como medir a velocidade e a estabilidade das entregas de software da sua equipe sem cair em métricas de vaidade]? Neste vídeo, explicamos o que são as **Métricas DORA** (*DevOps Research and Assessment*), o padrão de referência criado pela equipe de pesquisa associada ao Google Cloud para avaliar a maturidade e o desempenho de times de tecnologia.

**O que você vai ver neste vídeo:**
* **O que é o DORA:** A origem do framework no livro *Accelerate* (Nicole Forsgren, Jez Humble e Gene Kim) e nos relatórios anuais *State of DevOps*.
* **As 4 Métricas Principais (Four Keys):**
  1. **Deployment Frequency (Frequência de Deploy):** Com que frequência o código chega em produção.
  2. **Lead Time for Changes (Tempo de Espera para Mudanças):** Quanto tempo leva do *commit* até o código rodar em produção.
  3. **Change Failure Rate (Taxa de Falha de Mudanças):** Percentual de deploys que causam falhas, incidentes ou exigem *rollback*.
  4. **Time to Restore Service / MTTR (Tempo para Restaurar o Serviço):** Quanto tempo leva para recuperar o sistema após um incidente em produção.
* **Evolução do modelo:** A transição para 5 métricas — incluindo confiabilidade e taxa de retrabalho de deploy (*Deployment Rework Rate*) — organizadas entre **Throughput** (vazão) e **Instabilidade**.
* **Velocidade vs. Estabilidade:** Por que times de alta performance não escolhem entre entregar rápido ou com segurança, mas otimizam os dois juntos.
* **Boas práticas e armadilhas:** Como evitar a Lei de Goodhart, não usar métricas para ranquear pessoas ou times, e aplicar o conceito até mesmo em pipelines de dados.

---

📚 **Fontes e referências utilizadas:**
* DORA's software delivery performance metrics (DORA): https://dora.dev/guides/dora-metrics/
* DevOps Research and Assessment (Wikipedia): https://en.wikipedia.org/wiki/DevOps_Research_and_Assessment
* Métricas DORA: como medir o sucesso do Open DevOps (Atlassian): https://www.atlassian.com/br/devops/frameworks/dora-metrics
* DORA Metrics Explained: A Complete Guide for Engineering Leaders (GitRank): https://gitrank.dev/blog/dora-metrics-complete-guide-engineering-leaders
* DORA Metrics in DevOps: Your Guide to Boosting IT Performance (Abstracta): https://abstracta.us/blog/devops/dora-metrics-in-devops
* DORA Metrics: DevOps Performance, Implementation & Benefits (Talent500): https://talent500.com/blog/dora-metrics-devops-guide/
* DORA Metrics: the Right Answer to measuring engineering team performance (Jacob Kaplan-Moss): https://jacobian.org/2022/jun/17/dora-metrics/
* Métricas Técnicas que Todo CTO de SaaS Deve Monitorar (Codevops): https://www.codevops.com.br/blog/metricas-tecnicas-cto
* DORA Metrics For Data Pipelines (Thomas Nys): https://thomasnys.com/posts/dora-metrics-for-data-pipelines/

---

#DevOps #DORAMetrics #EngenhariaDeSoftware #TechLeadership #CICD #MetricasDeEngenharia

## Transcrição

_Transcrição automática, não revisada._

[0:00] Boas-vindas a esta nossa análise sobre as métricas Dora. Hoje a gente vai desvendar esse framework super embasado em pesquisas. Ele traz basicamente uma saída baseada em dados para aquele que talvez seja o maior dilema da engenharia de software, né? Criadas por pesquisadores renomados como Nicole Forgren, Jess Humble e Jean Kim, essas métricas viraram o padrão ouro. Elas tiram a gente daquele achismo puro e nos dão dados concretos sobre o desempenho das entregas de software. Velocidade versus estabilidade, as métricas principais, o impacto da IA, algumas aplicações reais, a implementação em si e no fim como ir além dos números. Bora lá. Começando com o bloco um, velocidade versus estabilidade, aquele eterno cabo de guerra da engenharia. Sabe, para entender de verdade o valor dessas métricas Dora, a gente precisa olhar para uma tensão clássica que rola em praticamente qualquer equipe tech. A grande dúvida é: o que vale mais a pena? Acelerar e lançar novas features a todo custo, mas correndo aquele risco gigante

[1:01] de quebrar tudo em produção ou ir com tanta calma, cheio de burocracias, que a inovação simplesmente morre na praia? Essa é aquela pergunta que tira o sono de lideranças e equipes de tecnologia dia após dia. E olha, e para qualquer um dos extremos é super perigoso. Se a gente foca só em velocidade, sem estabilidade nenhuma, a equipe acaba em burnout, os erros viram uma bola de neve e cria-se aquela cultura exaustiva onde todo mundo só paga incêndio. Por outro lado, focar só na estabilidade e sem agilidade destrói a competitividade da empresa. O mercado não perdoa e a estagnação é certa. Como a própria pesquisa mostra no longo prazo, o verdadeiro dilema é: queremos construir um software melhor de um jeito rápido ou um software pior, bem devagarzinho? Uma resposta parece óbvia, não acha? Ponto número dois, as métricas principais Dora. Ou seja, como criar uma ponte entre a taxa de transferência e a instabilidade. E é aqui que o modelo Dora brilha. Ele resolve esse dilema dividindo o desempenho em duas caixinhas principais:

[2:02] velocidade e qualidade. Lá na pesquisa original do famoso livro Accelerate de 2018, tínhamos quatro métricas chave. Aí em 2021 eles adicionaram uma quinta, a confiabilidade. Ela mede a saúde e a disponibilidade geral do sistema. O pulo do gato das equipes de altíssima performance é justamente conseguir equilibrar esses indicadores. Vamos destrinchar isso. A nossa primeira métrica é a frequência de implantação. Ela diz respeito a quantas vezes o código é lançado lá em produção e com sucesso. Claro, equipes de elite conseguem fazer várias implantações por dia e não, isso não quer dizer que o pessoal tá sendo imprudente ou correndo riscos desnecessários. Muito pelo contrário, isso mostra que eles têm um pipeline automatizado super maduro, capaz de lançar pedaços menores de código, o que joga o risco de cada lançamento lá pro chão. A segunda métrica de velocidade é o tempo de ciclo de mudanças. Basicamente é dar o play no cronômetro na hora que o código é consolidado no repositório e só parar quando ele tá rodando liso na produção. Simplificando as revisões de código e botando os testes automatizados de ponta

[3:04] a ponta para trabalhar, os times de ponta mantém esse tempo abaixo de uma horinha. é feedback rápido na veia, permitindo corrigir a rota em tempo record. Agora, entrando nas métricas de estabilidade, a gente tem a taxa de falha de mudança. Essa daqui é tipo o guarda-costas da operação, não deixa a velocidade imprudente fazer estrago. Ela mede a porcentagem de deploys que acabam degradando o serviço e exigem aquela correção desesperada de imediato. As equipes de elite conseguem segurar essa taxa estritamente entre 0 e 15%. E não tem mágica, tá? Isso só rola com testes automatizados bem rigorosos e implantações graduais. Mas bom, a gente sabe que problemas acontecem. Quando as coisas inevitavelmente falham em produção, os olofotes vão pro tempo para restaurar o serviço. Conseguir se recuperar de um incidente em menos de uma hora diminui um absurdo a dor de quem tá usando produto no dia a dia. Isso acaba forçando a equipe a construir arquiteturas muito mais resilientes, fáceis de restaurar, tudo apoiado por um monitoramento afiado e alertas precisos. O que nos leva à sessão três, o impacto

[4:06] da IA no DevOps. Aqui tem uma revivera volta que ninguém esperava nos dados. Dando uma olhada no relatório Dora de 2024, tem um dado bem marcante. Mais de 75% dos profissionais pesquisados já estão usando inteligência artificial nas tarefas diárias. E isso tá ligado a melhorias enormes na qualidade das documentações e na velocidade para revisar código, já que essas ferramentas generativas ajudam a otimizar e debugar lógicas super complexas em questão de segundos. Só que tem um porém gigantesco aí. A grande reviravolta dessa história toda é que mesmo com a programação rolando num ritmo bem mais rápido, essa adoção em massa da IA acabou gerando uma queda de 7,2% na estabilidade geral das entregas. Pois é, o código tá sendo gerado num ritmo mais alucinante do que a validação humana e automatizada consegue absorver. Isso criou um gargalo de instabilidade nos sistemas que pegou muita gente de surpresa. Entrando na sessão quatro, aplicações reais das métricas. Vamos ver como esse framework funciona além do software tradicional. Mesmo nascendo no

[5:08] mundo clássico da engenharia de software, essas métricas provaram ser altamente adaptáveis. Um ótimo exemplo é na engenharia de dados. Pra galera de dados, mudar um pipeline atua como um deploy. Se rolar o push de um modelo quebrado, isso é uma falha de mudança. Simples assim. Sabe quando um processamento noturno falha e leva horas para recuperar? Então, traduzindo o framework, equipes de dados de elite provam que também conseguem bater métricas formidáveis, entregando atualizações várias vezes ao dia. E a mesma lógica se aplica à segurança. As equipes de engenharia de segurança, que atuam junto com outros times, adotam essas métricas com uma meta bem clara. Garantir que as novas camadas de proteção não diminuam o ritmo da equipe principal. O esquema é manter a agilidade lá em cima, mas de olho grudado, para que a taxa de falhas ligadas a brechas de segurança fique sempre abaixo de 1%. É o casamento perfeito entre proteção e velocidade. Vamos pra sessão cinco. Implementação e armadilhas comuns. Como não cair nas armadilhas das métricas? Para medir isso tudo direito, a gente precisa integrar a

[6:09] coleta de dados direto nas ferramentas que a equipe já usa no dia a dia. Nada de inventar moda e criar mais processos burocráticos. A ideia é extrair a contagem de implantação de lugares como GitHub Actions ou Jenkins e puxar as taxas de falha e de recuperação lá das plataformas robustas de gestão de incidentes, tipo o Pager Duty ou Data Dog, aproveitar o que já tá rodando. E quando a gente centraliza esses registros dispersos num único armazém de dados, aí sim a mágica acontece. A gente consegue tirar insightes que realmente ajudam na prática. Olha só esse trecho de código SQL. Ele mostra como a gente pode calcular rapidamente a mediana daquele tempo de ciclo, vendo a diferença exata entre a hora do comite e a implantação efetiva. É nesse momento que os dados brutos ganham vida, trazendo uma visibilidade real para quem faz a gestão técnica. Mas calma que no meio de tanto dado tem um alerta fundamental. A Lady Goodhar diz o seguinte: "Quando uma medida se torna um alvo, ela deixa de ser uma boa medida. é a famosa armadilha das métricas de vaidade. Imagina só as equipes começando

[7:12] a fazer um monte de implantação irrelevante só para inflar os números do dia. Pior ainda é usar as métricas de forma tóxica para criar rankings individuais de quem programa mais ou menos. Isso simplesmente destrói a colaboração e a moral do time. Um perigo. Para fugir dessas ciladas, o jeito certo de implementar tem que seguir uns passos bem cautelosos. O passo número um é estabelecer uma linha de base segura, ou seja, ficar ali uma semana só medindo o cenário atual, sem julgar ninguém, entender de fato onde estão os gargalos técnicos antes de definir qualquer meta de melhoria é essencial para cultivar um ambiente saudável. A ideia central da medição não é punir os erros, mas sim pavimentar o caminho para uma evolução constante. E finalmente chegamos à sessão seis, indo além dos números. Lembrar que as métricas são a bússola, não o destino final. é absolutamente vital num perdeço de vista. As métricas Dora mostram a direção, mas os números numa tela de dashboard nunca vão ser o nosso objetivo principal. O sucesso de verdade transcende a tela e é vivenciado na

[8:13] operação prática. Fica óbvio quando o time de engenharia se sente plenamente confiante para subir algo em produção, até mesmo numa sexta-feira à tarde. É quando se gasta bem menos tempo apagando incêndios, o que invariavelmente leva clientes muito mais satisfeitos, lidando com menos bugs e que no final impulsiona todo o negócio. Isso deixa uma reflexão crítica e super provocativa pra gente fechar. para qualquer liderança em tecnologia. A pergunta que fica é: a forma como essas métricas estão sendo aplicadas hoje tá realmente impulsionando uma cultura sustentável de melhoria contínua ou só tá mascarando as coisas e criando uma nova bateria de metas exaustivas de vaidade? A honestidade ao responder essa pergunta é: no fim das contas, o que vai ditar se a iniciativa de engenharia vai ter sucesso a longo prazo ou não? Fica a reflexão.
