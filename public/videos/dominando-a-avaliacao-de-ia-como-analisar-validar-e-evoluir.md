# Dominando a Avaliação de IA: como analisar, validar e evoluir soluções inteligentes

O vídeo apresenta o Stax, ferramenta experimental do Google para avaliar modelos de linguagem com dados, e não por intuição: projetos de avaliação, conjuntos de teste bem escolhidos, um modelo no papel de juiz e a calibração com notas humanas.

Vídeo de Maurício Yokoyama Issei, publicado em 23 de janeiro de 2026 (6 min 33 s).
Assistir: https://www.youtube.com/watch?v=x-oKEMwdpng

_O vídeo e a transcrição estão em português. Os minutos entre colchetes, como [04:12], apontam para o trecho do vídeo._

## Do palpite ao dado

Quem desenvolve com IA conhece a rotina: testa um prompt, acha a resposta boa e segue. O vídeo chama isso de *vibe check*, uma verificação por intuição [00:23].

O problema técnico é que os modelos não são determinísticos. A mesma pergunta pode gerar respostas diferentes, e o teste tradicional, que espera um resultado fixo, não mede a qualidade [00:51].

O objetivo também não é uma nota alta num benchmark genérico. É fazer a IA funcionar de forma confiável para quem vai usar [01:15].

## O ciclo do Stax

O Stax é a ferramenta do Google que o vídeo apresenta para sair da intuição [01:35]. O próprio Google a descreve como experimental. O vídeo é de janeiro de 2026, e a situação mudou: a documentação do Google traz instruções para exportar os dados e menciona o desligamento do serviço. Segundo uma página de análise de produtos, a data prevista era 15 de dezembro de 2026, com o projeto passando a código aberto. Confira a situação antes de adotar o Stax. O método descrito aqui não depende dele.

O trabalho segue um ciclo [01:47]:

1. **Experimentar:** comparar modelos e prompts para ter uma primeira ideia [01:51].
2. **Avaliar:** usar conjuntos de dados estruturados e avaliadores customizados [01:56].
3. **Analisar:** olhar gráficos e dados e então decidir [02:03].

## Projetos de avaliação

Cada teste fica num projeto de avaliação, que funciona como um espaço de trabalho [02:10]. Há dois tipos [02:22]:

- **Modelo único:** estabelece uma linha de base da performance atual [02:26].
- **Lado a lado:** compara dois modelos ou dois prompts com os mesmos dados, como num teste A/B [02:33].

## Um bom conjunto de testes

A avaliação é tão boa quanto o conjunto de dados [02:55]. A qualidade dos exemplos vale mais que a quantidade [03:25]. O vídeo pede três tipos [03:06]:

- **Caminho feliz:** o uso comum [03:11].
- **Casos extremos:** as situações mais difíceis [03:13].
- **Testes adversariais:** pedidos que forçam os limites, como pedir um poema a um chatbot de atendimento [03:17].

## Um modelo como juiz

Para avaliar centenas ou milhares de respostas, a ideia é usar um modelo de linguagem como juiz. O Stax chama isso de *autorater* [03:33]. O juiz lê as respostas de outro modelo e dá notas com base em critérios claros [03:53].

A ferramenta traz avaliadores prontos para fluência, segurança e obediência às instruções [04:11]. O ganho maior, segundo o vídeo, vem dos avaliadores próprios, que medem o que importa para um produto, como o tom de voz de uma marca [04:27].

Criar um avaliador tem três passos [04:46]:

1. Definir a rubrica de avaliação no prompt [04:48].
2. Especificar o formato da resposta [04:52].
3. Calibrar: comparar as notas do juiz com as de pessoas de confiança. Se baterem, o avaliador pode trabalhar em escala [04:59]. A calibração não encerra o papel das pessoas: a documentação do Google recomenda manter a revisão humana feita pela equipe.

## Decidir com números

No exemplo do vídeo, o modelo B tem nota 0,92 em aderência à voz da marca, e o modelo A tem 0,75. A escolha passa a ser uma decisão que dá para defender com números [05:35].

## Perguntas frequentes

### O que é um autorater?

É um modelo de linguagem no papel de juiz: ele dá notas às respostas de outro modelo com base em critérios definidos [03:43].

### Por que calibrar o avaliador?

Para saber se as notas dele batem com as de pessoas de confiança, antes de usá-lo em escala [04:59].

## Fontes

- [Stop “vibe testing” your LLMs. It's time for real evals.](https://developers.googleblog.com/en/streamline-llm-evaluation-with-stax/): Blog de desenvolvedores do Google. Sustenta que o Stax é uma ferramenta experimental, que traz avaliadores automáticos prontos e que permite criar avaliadores próprios, por exemplo para a voz de uma marca.
- [Evaluation best practices](https://developers.google.com/stax/best-practices): Documentação do Google. Sustenta que o conjunto de testes deve incluir o caminho feliz, casos extremos e exemplos adversariais, e que a revisão humana pela equipe continua importante.
- [Export or Delete your data](https://developers.google.com/stax/data-export): Documentação do Google. Sustenta que há instruções para exportar os dados do Stax e que o serviço seria desligado.
- [Stax Review (2026)](https://www.itechguides.com/products/stax/): Página de análise de produtos, que não é do Google. Sustenta que, segundo o Google, os serviços hospedados do Stax seriam desligados em 15 de dezembro de 2026, com a passagem do projeto para código aberto.

Revisado por processo automatizado com IA, sob responsabilidade de Maurício Yokoyama Issei em 28 de dezembro de 2026.

Assuntos: [Dados e decisão](https://mauricio.issei.com.br/temas/dados-e-decisao)

## Sobre o vídeo

Neste vídeo, você vai entender como avaliar sistemas de Inteligência Artificial de forma estratégica e prática, indo muito além de métricas superficiais. Abordamos critérios técnicos, riscos, qualidade das respostas, confiabilidade e como transformar avaliação em vantagem competitiva.

Se você atua com tecnologia, dados, produtos digitais, arquitetura de soluções ou tomada de decisão, este conteúdo vai ajudar a elevar seu nível de análise e maturidade no uso de IA.

🔍 Você vai aprender sobre:

O que realmente importa na avaliação de soluções de IA
Como identificar limitações, vieses e riscos
Critérios práticos para medir qualidade, consistência e utilidade
Como usar avaliação para melhorar resultados e decisões
Visão estratégica para times técnicos e de negócio

#InteligênciaArtificial #IA #Tecnologia #AvaliaçãoDeIA #Dados #Inovação #ArquiteturaDeSoftware #TransformaçãoDigital

## Transcrição

_Transcrição automática, não revisada._

[0:00] Sabe, no mundo da inteligência artificial, tem uma pergunta que não quer calar: como a gente sabe se um modelo é bom de verdade? É um desafio e tanto, e é justamente sobre isso que a gente vai conversar hoje. Vamos mergulhar numa ferramenta do Google chamada Estacks, que foi criada para ajudar a gente a avaliar os grandes modelos de linguagem, os famosos LLMs, de um jeito preciso, com base em dados de verdade. Olha quem tá aí na lida desenvolvendo com IA conhece bem essa rotina. Você testa um prompt, a resposta vem, hum, parece bom e vida que segue. A gente pode chamar isso, de forma descontraída, de vibe check, aquela verificação na base da intuição, do sentimento. Mas a grande questão é: como que a gente sai desse achismo e transforma essa sensação em algo concreto, em dados que a gente pode medir e repetir? E aí é que o desafio técnico aparece. Pensa só, um software tradicional, você dá uma entrada, ele te dá sempre a mesma saída. Com IA não é bem assim. Os modelos são o

[1:00] que a gente chama de não determinísticos, ou seja, a mesmíssima pergunta pode gerar respostas diferentes a cada vez. E isso, claro, quebra completamente a lógica dos testes tradicionais, né? Aqueles que esperam um resultado certinho, fixo. Eles simplesmente não servem para medir a qualidade de verdade. E essa frase aqui resume a filosofia por trás de tudo isso. A questão não é só correr atrás de uma nota alta num benchmark genérico que muitas vezes não quer dizer nada. O verdadeiro objetivo é garantir que a IA funcione bem, de forma confiável para as pessoas que vão usar lá na ponta. É construir pensando nos usuários. Pois é, e é exatamente para resolver esse problema que o Estacks aparece. É a ferramenta do Google desenhada para isso, para tirar a gente da intuição, do vibe check, e nos levar para um lugar de precisão, de decisões baseadas em dados. O Estacks organiza tudo num ciclo, um fluxo de trabalho bem redondinho e poderoso. Pensa assim: primeiro a gente experimenta, compara modelos, prompts, só para ter uma ideia do que tá funcionando melhor. Depois vem a parte da avaliação para valer, sabe? Deixar o achismo de lado e usar datasets

[2:01] estruturados e avaliadores customizados. E por fim, a análise. Olhar os gráficos, os dados e aí sim, tomar as decisões com segurança. &gt;&gt; Tá, mas e na prática, como é que esse ciclo funciona? Bom, tudo começa com o que a ferramenta chama de projeto de avaliação. Imagina que é como se fosse uma pasta, um espaço de trabalho para cada teste específico que você vai fazer. &gt;&gt; E dentro do Stacks, dá para seguir por dois caminhos principais. O primeiro é o de modelo único. Ele é perfeito para, sabe? Estabelecer um ponto de partida, uma linha de base para entender a performance atual. Agora, o outro é o lado a lado. Esse é o clássico teste A/B. Você coloca dois modelos ou dois prompts um contra o outro com os mesmos dados e vê qual se sai objetivamente melhor. É uma comparação direta. &gt;&gt; Certo, mas todo projeto de avaliação precisa de combustível, né? E esse combustível são os dados. Não tem jeito. A qualidade da sua avaliação vai ser tão boa quanto a qualidade do seu dataset. Então, vamos entender o que faz um

[3:01] dataset ser realmente bom. E olha, o segredo aqui não é ter um milhão de exemplos, mas sim os exemplos certos. Um bom dataset precisa ter de tudo um pouco. Tem que ter o caminho feliz, o uso comum, sabe? Mas também tem que ter os casos mais cabeludos, os edge cases. E muito importante, os testes adversários. Tipo, chegar para um chatbot de atendimento e pedir para ele escrever um poema. Como ele reage a isso? É testar os limites. No fim das contas, a qualidade dos exemplos vale muito mais que a quantidade. &gt;&gt; Ok. Então, a gente já tem o projeto configurado e um dataset de qualidade. Mas, e agora? Como é que a gente avalia centenas, talvez milhares de respostas sem enlouquecer? É aqui que entra uma ideia genial. Usar um LLM como juiz. No Stacks, eles chamam isso de auto raters. A ideia é nossa, de uma simplicidade brilhante. Basicamente se pega um modelo de IA bem poderoso e se dá a ele o papel de juiz. Ele vai olhar as respostas de outro modelo e dar uma nota com base numa

[4:02] lista de critérios bem claros. Isso, isso permite escalar a avaliação de um jeito que seria impossível fazer manualmente. Simplesmente não dá para comprar. E para facilitar a vida, o Stats já vem com kit de avaliadores prontos para coisas mais comuns. Por exemplo, ele pode checar a fluência do texto, a segurança do chat ou se o modelo está obedecendo as instruções direitinho. São ótimos para dar aquele pontapé inicial e começar rápido. Mas aqui está o pulo do gato. Esses avaliadores padrão são bons, mas o poder de verdade aparece quando se criam avaliadores personalizados, porque aí dá para medir o que realmente importa para um produto específico. Coisas únicas como, por exemplo, se a resposta está seguindo o tom de voz de uma marca. Isso um benchmark genérico nunca vai dizer. E para criar um desses, o processo é bem direto. São três passos. Primeiro se definem as regras do jogo, a rubrica de avaliação lá no prompt. Segundo, se especifica como a resposta deve ser formatada para que o sistema entenda. E terceiro, o passo mais importante, calibrar. Se pega as notas do juiz robô

[5:04] e se compara com as notas que humanos de confiança deram. Se as notas estiverem batendo, pronto. O Auto Order está calibrado e pronto para trabalhar em escala. Beleza. Com todos esses componentes no lugar, a gente para de só coletar dados e começa de fato a tomar decisões. É a hora em que todo aquele trabalho duro se transforma em inteligência, em sites para poder lançar as coisas com mais confiança. E esse gráfico aqui mostra o resultado final de forma perfeita. Lembra do vibe check? Do acho que o modelo B é melhor? Acabou. Agora a gente tem um dado preto no branco. O modelo B teve uma nota de 0.92 em aderência à voz da marca contra 0.75 do modelo A. Fica óbvio qual versão escolher. E é uma decisão que dá para defender com números. E no fim do dia, é disso que se trata. É sobre parar de adivinhar e começar a decidir com base em dados. É sobre medir o que realmente faz a diferença para quem usa o produto. É sobre automatizar um trabalho que antes era manual e repetitivo. E o resultado

[6:05] de tudo isso é poder inovar mais rápido e lançar produtos de IA muito melhores de com uma confiança que antes não existia. &gt;&gt; Isso tudo nos deixa com uma pergunta bem interessante para o futuro, né? Se uma parte tão crítica como a avaliação de qualidade pode ser automatizada, o que acontece com o tempo e a energia das equipes de desenvolvimento que foram liberados? Onde é que a criatividade humana vai focar agora? Na próxima onda de inovação em IA.
