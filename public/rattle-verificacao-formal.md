# Rattle: o que a verificação formal prova e o que ela não prova

> Versão Markdown (GEO/AEO) de <https://mauricio.issei.com.br/rattle-verificacao-formal>. Autor: **Maurício Yokoyama Issei** · pt-BR · Publicado: 2026-12-19 · Atualizado: 2026-12-19.

## Em síntese

Rattle aproxima programação de sistemas e verificação formal: expressa propriedades de funções em contratos, transforma esses contratos em obrigações matemáticas e emprega um assistente de provas para verificá-las. **A cadeia, porém, não elimina a confiança em componentes de software, nem demonstra a adequação das especificações à intenção humana.**

- **Elos sem prova** — a tradução da fonte para a MIR e a leitura dos contratos são confiadas; o AnTT verifica só as provas. A correspondência do modelo x86/Linux com a máquina real é testada, não demonstrada.
- **Backend provado** — para os executáveis cobertos pelo veredito completo, o backend demonstra uma relação entre a semântica da MIR e os bytes resultantes da compilação.
- **Limites declarados** — disponibilidade de recursos, tempo, memória e canais laterais não estão garantidos.
- **Estágio experimental** — preview de pesquisa, sem manutenção e não auditado para segurança.

## Resumo

Rattle aproxima programação de sistemas e verificação formal: expressa propriedades de funções em contratos, transforma esses contratos em obrigações matemáticas e emprega um assistente de provas para verificá-las. Seu desenho procura prolongar essa cadeia de garantias até o executável x86-64 Linux, apoiando-se em backends de compilação verificados e em um modelo formal da máquina. A cadeia, porém, não elimina a confiança em componentes de software, nem demonstra a adequação das especificações à intenção humana. Este artigo examina a arquitetura, a experiência de programação, a teoria de tipos do AnTT e os limites da garantia, distinguindo sistematicamente teoremas, pressupostos e evidências experimentais. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) [3](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

## 1. Introdução e motivação

A correção de um programa envolve problemas distintos: a segurança das operações que ele realiza, a conformidade do resultado com o comportamento especificado e a correspondência entre o programa analisado e aquele que efetivamente é executado. Rattle é uma tentativa experimental de abordar esses problemas em conjunto, sem abandonar a expressividade e o desempenho desejados na programação de sistemas de propósito geral.

No README, a Anthropic vincula explicitamente o projeto a um cenário de desenvolvimento em que modelos de linguagem produzem grande parte do código. Nessa hipótese, modelos mais capazes também ajudariam a construir provas formais para implementações progressivamente complexas. O objetivo não é tornar a saída de um LLM intrinsecamente confiável, mas submetê-la a uma verificação mecanizada, com uma base de confiança relativamente pequena. Trata-se de uma motivação de pesquisa; não de uma demonstração de que a IA já consegue verificar qualquer sistema. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

A organização do repositório reflete a separação de responsabilidades:

| Diretório | Responsabilidade |
|---|---|
| `rattle/` | Linguagem, compilador, lógica de programas, biblioteca padrão e exemplos. |
| `antt/` | Teoria de tipos dependentes e assistente de provas AnTT, no qual se formulam contratos e provas. |
| `x86-model/` | Formalização de processadores x86 e processos Linux, desenvolvida em Lean e AnTT. |

Fonte: README principal [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md).

O ponto de partida é a distinção entre escrever uma implementação e apresentar uma evidência verificável de que ela respeita uma especificação. A qualidade dessa evidência depende tanto do que foi provado quanto das hipóteses sob as quais a prova foi aceita.

## 2. Arquitetura de verificação ponta a ponta

### 2.1. Do código-fonte à representação intermediária

As funções de Rattle podem declarar pré-condições (`requires`) e pós-condições (`ensures`) em AnTT. O compilador representa o código em MIR (*Mid-level Intermediate Representation*) e gera as obrigações de prova referentes à semântica formal dessa representação. A prova não consiste em executar a função com entradas de teste: ela precisa estabelecer o contrato sobre o comportamento modelado. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

A afirmação de verificação ponta a ponta deve ser interpretada à luz da seguinte arquitetura.

```mermaid
flowchart TD
    S["Código Rattle e contratos"] --> F["Frontend — confiado"]
    F --> M["MIR — semântica formal"]
    M --> O["Obrigações de prova"]
    P["Provas e especificações"] --> O
    O --> A["AnTT — verificação de provas"]
    M --> B["Backend — teorema de compilação"]
    A --> V["Veredito do programa"]
    B --> V
    B --> E["Executável x86-64 Linux"]
    X["Modelo formal x86/Linux"] --> B
    X -. "Correspondência testada e assumida" .-> R["Máquina e Linux reais"]
    E --> R
```

*Figura 1 — Síntese conceitual da arquitetura, elaborada a partir do README e do modelo de ameaças. O diagrama representa relações entre artefatos e garantias, não a ordem exata das fases de um build.* [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

### 2.2. O que o backend prova

A MIR possui semântica formalizada. Para os executáveis cobertos pelo veredito completo, o backend demonstra uma relação entre essa semântica e os bytes resultantes da compilação. Os detalhes do teorema utilizam a propriedade denominada `IsBuiltFrom`. A garantia é relativa ao modelo de máquina e admite os comportamentos excepcionais previstos nesse modelo, inclusive abortos por recursos. Não é uma promessa de que todo build terminará, terá sucesso ou produzirá uma otimização específica. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

Há uma distinção adicional: o teorema sobre o código-fonte do backend não equivale à certificação integral do binário do compilador que o desenvolvedor executa. O processo de bootstrap e as dependências incorporadas ao executável `rattle` permanecem na base confiável. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

### 2.3. As duas fronteiras sem prova de equivalência

| Transição | Natureza da garantia |
|---|---|
| Fonte Rattle → MIR | Frontend confiado; não há ainda semântica formal da linguagem de superfície que permita provar essa tradução. |
| Contratos → obrigações na MIR | Tradução confiada: o frontend lê os contratos, e um erro nessa leitura gera obrigações de prova para outra afirmação. O AnTT verifica só as provas formais dessas obrigações de prova. |
| MIR → executável x86-64 | Preservação semântica demonstrada segundo o teorema do backend, em builds cobertos e sob suas hipóteses. |
| Modelo x86/Linux → máquina real | Correspondência submetida a testes, não demonstrada formalmente. |

Fontes: [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md).

O modelo não é apenas uma descrição abstrata de instruções: o README relata a execução de Linux e de aplicações como GCC, Python, Java com JIT, nginx, Doom e Lean no modelo. Isso constitui evidência de sua capacidade executável, mas não demonstra equivalência com todas as execuções possíveis do processador físico e do kernel real. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

## 3. A linguagem Rattle na prática

### 3.1. Familiaridade com Rust e adoção progressiva

O Guia do Rattle descreve uma linguagem de sintaxe e modelo de propriedade próximos aos de Rust. Cada valor tem um proprietário (*ownership*); referências compartilhadas `&` permitem leitura, e `&mut` expressa empréstimo exclusivo para escrita. A linguagem inclui estruturas, enumerações, casamento de padrões (*pattern matching*), parâmetros genéricos, traits, closures e funções assíncronas. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

Existem duas formas de escrever programas:

| Característica | Dialeto Rust — `.rs` ou `#![dialect(Rust)]` | Rattle padrão — `.rt` |
|---|---|---|
| Segurança de memória | Provas geradas sem contratos ou provas manuais para exemplos de código seguro | Obrigações de prova quando necessárias |
| Overflow e indexação inválida | Podem causar panic | Exigem demonstração de validade nas operações comuns |
| Ponto flutuante | NaN permitido | Operadores exigem prova de que o resultado não é NaN |
| Descarte de valores | Tipos declarados admitem descarte | Linearidade por padrão |
| Correção funcional | Não decorre somente da segurança de memória | Pode ser estabelecida por contratos |

O dialeto é um caminho de adoção gradual, não uma afirmação de compatibilidade integral com o ecossistema Rust. Código dos dois dialetos pode interagir, segundo o guia. As garantias continuam condicionadas a um build verificado. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

### 3.2. Organização de um crate

Um *crate*, a unidade de organização e compilação, separa implementação, especificação e demonstração:

| Caminho | Conteúdo |
|---|---|
| `src/` | Implementações e contratos. |
| `specs/` | Vocabulário matemático utilizado nos contratos. |
| `proofs/` | Demonstrações das obrigações geradas. |
| `lemmas/` | Lemas que podem ser importados por outros crates. |
| `BUILD.bazel` | Declaração de build por meio de `rattle_library` ou `rattle_binary`, dependências e opções. |

O build regular verifica as provas. Há também mecanismos de verificação incremental para desenvolvimento. Uma biblioteca que compila isoladamente, contudo, não constitui por si só um programa integralmente verificado; algumas condições são estabelecidas apenas na composição final. Desativar a prova, por exemplo com `proved = False`, retira as garantias do projeto. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

### 3.3. Contratos: o compromisso entre chamador e implementação

Uma pré-condição determina o que o chamador deve estabelecer antes de invocar a função. A pós-condição limita os resultados admissíveis quando a função retorna. Não são verificações dinâmicas: são proposições examinadas no processo de prova. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

| Cláusula ou atributo | Significado |
|---|---|
| `requires { P }` | O chamador verificado precisa demonstrar P. |
| `ensures { Q }` | Q caracteriza o retorno da função, quando ocorre. |
| `#[never_panics]` | Exclui panic, sob as hipóteses aplicáveis. |
| `#[total]` | Exclui panic e estabelece terminação, condicionada à ausência de inanição de threads; não realiza IO do próprio programa; a resposta às chamadas do runtime é uma hipótese. |
| `#[unconfined]` | Permite efeitos de IO e encerramento por `exit`, incluindo chamadas como `println!`. |

As duas últimas modalidades não devem ser confundidas: um `main` que usa `println!` precisa ser não confinado no exemplo descrito pelo guia, não podendo receber `#[total]` nem `ensures`. As limitações de recursos continuam aplicáveis inclusive a funções totais. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

#### Exemplo: especificando a função de máximo

A função `max` do guia usa inteiros sem sinal de oito bits e estabelece que o valor retornado corresponde à definição matemática de máximo. O excerto abaixo adapta o exemplo oficial, renomeando os argumentos e formatando o corpo em várias linhas. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

```rust
#[total]
pub fn max(a: u8, b: u8) -> u8
    ensures { result ≡ specs.larger a b }
{
    if a < b {
        b
    } else {
        a
    }
}
```

A função matemática correspondente pertence ao arquivo `specs/Lib.antt`. Este fragmento, adaptado com os mesmos nomes de argumentos, pressupõe os imports de `ℕ`, `ltb` e `cond` presentes no guia.

```text
abbrev pub larger : ℕ → ℕ → ℕ
larger a b = cond (ltb a b) b a
```

A função de implementação trabalha com valores de máquina `u8`; a especificação opera sobre naturais, abstraindo sua representação. O identificador `result` designa o retorno. A palavra `abbrev` permite que a definição de `larger` seja expandida durante o raciocínio. No exemplo original, a obrigação gerada possui um campo referente ao retorno e a prova trata as duas alternativas do condicional usando `grind_qf`. O leitor pode consultar o código completo e sua prova no guia. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

#### Exemplo: acesso a um vetor sem cheque dinâmico de limites

O README apresenta este accessor de `Vec` (excerto; formatação compactada): [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md)

```rust
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

A pré-condição desloca a obrigação de validade do índice ao chamador verificado; a pós-condição relaciona a referência retornada ao elemento correspondente na visão matemática do vetor. O uso de `unsafe` não equivale a liberar a função da prova. O exemplo ilustra como uma operação de baixo nível pode ser encapsulada por um contrato demonstrável, sem a verificação de limites a cada acesso. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

O guia também diferencia o modelo de referências: `x.now` observa uma referência compartilhada; uma referência mutável admite a descrição de seu valor anterior pela projeção `x.old` e de seu valor no término do empréstimo por `x.new`. Isso permite formular propriedades sobre transformações de estado. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

### 3.4. Operadores e obrigações de prova

Aritmética e acesso à memória oferecem exemplos locais da substituição de certas checagens dinâmicas por exigências estáticas.

| Operação em Rattle padrão | Propriedade a demonstrar |
|---|---|
| `a + b`, `a - b`, `a * b`, `-a` | Resultado representável, sem overflow. |
| `a / b`, `a % b` | Divisor diferente de zero e quociente representável. |
| `a << n`, `a >> n` | Deslocamento não negativo e inferior à largura em bits. |
| `a[i]` | Índice dentro dos limites. |
| `&a[i..j]` | Intervalo válido; em strings, respeita também limites de caracteres. |
| `n as u8` | O valor cabe no tipo de destino. |
| Operações aritméticas sobre `f32` e `f64` | Resultado diferente de NaN. |

Fonte: seção de operadores do Guia [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md).

Quando se deseja deliberadamente aritmética modular, o guia indica métodos como `wrapping_add`. Para NaNs, existe `std::num::MaybeNan<f64>`. A condição sobre NaN não se estende automaticamente a toda a biblioteca de ponto flutuante: o guia ressalta que métodos como `mul_add` e `hypot` ainda podem produzir NaN. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

### 3.5. Linearidade: consumir, descartar ou duplicar

Os *linear types* (tipos lineares) são o padrão da linguagem. A diferença entre as categorias aparece quando um valor deixa de ser necessário.

| Categoria | Consumo e descarte | Duplicação |
|---|---|---|
| Linear | Exige consumo exatamente uma vez; abandono implícito é erro | Não livre |
| `Drop` | Afim: admite descarte automático, eventualmente com destrutor | Não livre |
| `Copy` | Admite descarte; não possui destrutor | Livre, mediante cópia da representação |

Tipos próprios podem declarar `#[derive(Drop)]` para recuperar o comportamento de descarte comum em Rust. Um algoritmo genérico que precise descartar um parâmetro `T` deve exigir `T: Drop`. A linearidade não é uma prova geral de ausência de vazamentos: o guia aponta, por exemplo, armazenamentos estáticos e ciclos de referências contadas. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

## 4. AnTT: a linguagem das provas

### 4.1. Teoria de tipos dependentes e núcleo cúbico

O AnTT é simultaneamente uma teoria de tipos dependentes e um verificador de provas. Sua sintaxe se aproxima de Agda e sua base formal utiliza teoria de tipos cúbica cartesiana (*Cartesian cubical type theory*). Uma demonstração é representada por um termo cuja adequação ao tipo esperado deve ser verificada. [3](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md) [7](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/sources.md)

O primer introduz os seguintes conceitos:

- **Igualdade como caminho —** `x ≡ y`: a igualdade é expressa por um tipo de caminhos parametrizados pelo intervalo cúbico, com extremos fixados em x e y.
- **Proposição —** `IsProp`: condição de que quaisquer elementos do tipo estejam relacionados por um caminho.
- **Conjunto —** `IsSet`: condição de que os tipos de caminhos entre elementos sejam proposições.
- **Produto —** `A × B`: um termo oferece ambos os componentes.
- **Soma —** `A ⊎ B`: traz uma das alternativas identificada por seu construtor. Não se deve confundir essa soma com uma disjunção proposicional truncada.
- **Função —** `A → B`: quando utilizada na interpretação lógica, representa implicação.

No código de provas, casamento de padrões é compilado em eliminadores, e recursão é estrutural. Assim, a linguagem de demonstração se organiza por construção e transformação de termos tipados, em vez de depender somente de scripts imperativos de táticas. [3](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)

### 4.2. Construção interativa com metas e buracos

O mecanismo dos *holes* (buracos, escritos `?`) permite trabalhar de forma incremental. Uma prova incompleta revela qual tipo falta construir e quais hipóteses estão disponíveis naquele ponto. Isso não é aceitação de um teorema sem demonstração: trata-se de uma modalidade de trabalho provisório. [3](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)

| Comando | Finalidade |
|---|---|
| `antt check --allow-holes FILE` | Inspecionar metas ainda abertas e erros do arquivo. |
| `antt check src` | Checagem final do projeto sem buracos nem erros. |
| `antt info FILE:LINE:COL` | Examinar a meta, tipo ou definição na posição. |
| `antt type FILE NAME` | Consultar o tipo declarado de um nome. |
| `antt report FILE` | Gerar relatório estruturado em JSON. |

Fonte: seção inicial do Primer [3](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md).

No Rattle, a forma da prova deriva das necessidades geradas para uma função. O guia mostra, para `max`, um registro de obrigações em que cada campo precisa ser preenchido com uma prova. O contexto conhecido registra fatos do caminho executado, permitindo que cada ramo seja analisado separadamente. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

### 4.3. Táticas e automação

AnTT oferece chamadas que produzem termos de prova, entre elas: [3](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)

| Tática | Papel |
|---|---|
| `omega` | Aritmética linear dos tipos numéricos nativos. |
| `grind` | Raciocínio combinado com aritmética, igualdades, casos e lemas. |
| `grind_qf` | Variante baseada nos fatos disponíveis, com separação de casos; sem busca geral de lemas. |
| `rw` | Reescrita por uma igualdade. |
| `simp` | Simplificação mediante aplicação repetida das regras de reescrita fornecidas. |
| `cc` | Fechamento por congruência a partir de igualdades. |
| `hlevel` | Demonstração de propriedades como `IsProp` e `IsSet`. |
| `search`, `assumption`, `first_of` | Busca de lemas, aproveitamento de hipóteses e tentativa de alternativas. |

Em um crate Rattle, pode-se configurar `default_tactic` em `proofs/Lib.antt` para tentar resolver as metas não preenchidas manualmente. Isso não dispensa que o resultado seja aceito pelo verificador. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

Quando várias obrigações dependem da mesma propriedade, `prove!` possibilita acrescentar uma meta intermediária. O exemplo do guia utiliza duas metades cuja soma deve caber em um byte; a asserção intermediária é `prove! { left + right < 256 };`. Esse fato fica disponível às metas seguintes como `known.prove` e não vira instrução executável. Invariantes de laços e medidas decrescentes para terminação são outros mecanismos usados na construção das provas. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md)

### 4.4. Axiomas e hipóteses declaradas

Uma prova pode depender de afirmações tomadas como verdadeiras sem demonstração dentro do sistema: os axiomas. O AnTT genérico permite axiomas declarados com autorização explícita. No Rattle, um crate não introduz arbitrariamente axiomas próprios; pode declarar dependências de axiomas fornecidos por bibliotecas AnTT. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) [3](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md)

Entre os exemplos oficiais estão o terceiro excluído, `Prim.Axiom.lem`, e o axioma da escolha, `Prim.Axiom.ac`. Sua autorização aparece no atributo `axioms` da regra Bazel. Dependentes devem reproduzir as autorizações necessárias. O veredito informa os axiomas empregados, permitindo identificar hipóteses adicionais das quais depende a demonstração. Essa lista importa porque um axioma falso compromete todas as garantias do veredito, não só a afirmação em que aparece (seção 5.5). A documentação registra que a consistência de AnTT com esses dois axiomas é esperada, mas não demonstrada; a lógica, a biblioteca padrão e o compilador de Rattle não os habilitam. [2](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

## 5. Modelo de ameaças, base confiável e limitações

O modelo de ameaças explicita uma separação essencial: uma prova incorreta deveria ser recusada sob uma base confiável correta, mas a aceitação de uma prova não protege contra uma especificação inadequada, componentes confiados defeituosos ou interferência hostil no ambiente de build. A documentação alerta particularmente contra confiar em código, dependências e arquivos de build maliciosos. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

### 5.1. Garantias de um programa verificado

Para um executável com veredito completo, sem hipóteses adicionais inválidas e respeitando o modelo de ambiente, o projeto estabelece:

1. Ausência de comportamento indefinido (*undefined behavior*, UB) da MIR, para todas as entradas e ordens possíveis de execução das threads previstas pelo modelo.
2. Conformidade com o contrato de `main`, inclusive ausência de panic caso o contrato a exija.
3. Terminação no caso de `main` total, considerando escalonamento sem inanição e resposta do Linux às chamadas necessárias ao runtime.

Terminar não significa concluir com sucesso. Abortar também encerra a execução, e qualquer execução pode abortar por falta de memória, de pilha ou de threads (seção 5.2). A garantia de terminação diz que a execução para, não que ela chega ao resultado esperado. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

Há uma precisão importante sobre memória: a MIR não impõe, por si só, todas as regras de aliasing e de alocação. Propriedades como não acessar além de uma alocação do heap, não usar memória liberada e não liberá-la duas vezes dependem dos contratos da biblioteca padrão, que integram a base confiável. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

### 5.2. O que não está garantido

| Propriedade | Limite documentado |
|---|---|
| Disponibilidade de recursos | Stack, heap, threads e estruturas de execução podem se esgotar. |
| Progresso útil | O teorema admite aborto imediato por stack overflow; um resultado de prova não demonstra que o programa realizou trabalho útil. |
| Tempo e memória | Não há limite geral demonstrado para essas grandezas. |
| Segurança de canais laterais | Não se provam propriedades temporais como execução em tempo constante. |
| Persistência de arquivos | Contratos sobre IO descrevem chamadas ao sistema, não necessariamente o conteúdo efetivamente persistido. |
| Build não verificado | Não há garantias de segurança, inclusive para código que aparenta ser seguro. |

Uma ressalva adicional: certos limites sobre `main` podem excluir o aborto por falta de memória e descrever chamadas do código do programa, mas não constituem um mecanismo geral de prova dos requisitos de pilha nem cobrem todas as operações internas do runtime. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

O caso do stack overflow merece destaque. Na própria semântica contemplada pelo teorema, é admissível que uma chamada resulte em aborto de pilha. Portanto, um programa que abortasse imediatamente por essa razão poderia satisfazer qualquer contrato nesse sentido formal. A aprovação de uma prova não elimina a necessidade de execução e de aferição do comportamento operacional.

### 5.3. A base computacional confiável (TCB)

A *trusted computing base* (TCB) é o conjunto de componentes, definições e hipóteses cuja correção é necessária para interpretar a aceitação do programa como evidência válida. Seu tamanho reduzido é um objetivo do projeto, não uma certificação de segurança de todos os seus elementos. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

| Componente | O que se assume |
|---|---|
| AnTT: núcleo, elaborador, cache e interface | A verificação rejeita provas inválidas, interpreta corretamente as afirmações e não reaproveita resultados inadequados. |
| Frontend do Rattle | A tradução fonte → MIR e a leitura dos contratos são corretas. |
| Definições e biblioteca padrão | Semântica da MIR, lógica de programas, enunciados dos teoremas e contratos de biblioteca representam as propriedades pretendidas. |
| Modelo x86/Linux | Correspondência adequada com o processador e o kernel, dentro das hipóteses declaradas. |
| Driver | Associa corretamente as provas examinadas ao veredito e ao executável produzido. |
| Binário `rattle` e bootstrap | O compilador executado se comporta como seu código analisado; pressupõe-se a correção do bootstrap e das dependências AnTT e musl, entre outras. |
| Build | Bazel, regras do projeto, caches, resultados pré-verificados eventualmente reutilizados e resistência a colisões do SHA-256 são confiados. |

O verificador de empréstimos (*borrow checker*) e o gerador de provas não precisam receber a mesma confiança em sua correção, pois as provas resultantes são examinadas por AnTT. Isso não torna confiável toda a interpretação de entrada ou todo o driver. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

O ambiente modelado possui fronteiras concretas: o resumo especifica um processador x86-64-v3 coberto pelo modelo e um Linux cujo comportamento corresponda ao pretendido na versão 6.18. Entre os pressupostos estão a ausência de alteração externa dos registradores ou memória do processo, a não interferência de um depurador, condições de inicialização e restrições a determinados arquivos especiais. Tais pressupostos não são impostos dinamicamente pelo executável. O projeto testa a versão Lean do modelo e assume sua correspondência com a versão AnTT. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md)

### 5.4. Falhas conhecidas e interpretação dos contratos

O modelo de ameaças registra problemas no cache do AnTT, inclusive casos em que artefatos desatualizados levaram à aceitação de afirmações falsas. O elaborador também tem limitações: operadores e nomes podem ser interpretados de maneira distinta daquela que um leitor espera. Essas questões atingem a fronteira de confiança, pois o verificador de tipos examina o enunciado elaborado, não a intenção original de quem escreveu o texto. Há ainda erros conhecidos de tradução no frontend. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

Ao revisar uma especificação, não se deve projetar automaticamente sobre o texto em AnTT as convenções de precedência, ligação de nomes e operadores de Rust. O documento detalhado destaca, por exemplo, que um nome aparentemente constante em um padrão pode introduzir uma variável, ampliando inadvertidamente o conjunto de resultados aceitos. O significado de operadores e suas importações precisa ser considerado. [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

Outra distinção crucial é a diferença entre um programa verificado, uma biblioteca que apenas compila e um build apoiado em axiomas. A documentação recomenda examinar os contratos, suas definições, os axiomas efetivamente declarados e o veredito do programa completo, bem como reconstruir caches após alterações que possam comprometer a validade dos resultados. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

### 5.5. A fronteira FFI

A *Foreign Function Interface* (FFI) permite chamadas a código externo, como funções de C. Nessa situação, o contrato declarado de cada função externa é uma hipótese axiomática. Um único axioma falso anula todas as garantias do veredito, inclusive a segurança de memória. Por isso, verificar o programa imprime esses axiomas e os grava em `NOME.verdict.axioms`, onde devem ser revisados. [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

Mais importante: para um programa com esse tipo de código externo, o veredito se limita à MIR. Não há um teorema que cubra o executável final integrado com o código estrangeiro. Logo, a presença de um backend verificado não deve ser confundida com a composição automática de provas entre linguagens. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

## 6. Fundamentos teóricos e trabalhos relacionados

As listas bibliográficas oficiais ajudam a situar Rattle e AnTT na tradição de linguagens, compiladores e métodos formais. Elas identificam ideias aproveitadas pelo projeto e, no caso de AnTT, distinguem material efetivamente lido, consultado parcialmente ou apenas coletado. Não se deve tratá-las como uma prova publicada da correção integral do sistema. [6](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/RELATED_WORK.md) [7](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/sources.md)

### 6.1. Rattle: semântica, lógica de programas e compilação

| Linha de pesquisa | Referências catalogadas | Relação com o projeto |
|---|---|---|
| Segurança e propriedade de memória | RustBelt; RustBelt Meets Relaxed Memory; RefinedRust; RFC 2094 e Polonius | Empréstimos, recursos lógicos e raciocínio sobre memória. |
| Semântica | MiniRust; Interaction Trees (Xia et al., POPL 2020); Choice Trees (Chappe et al., POPL 2023) | Representação de programas, operações abertas e não determinismo. |
| Compilação verificada | CompCert; Concurrent CompCert; Cho et al. (PLDI 2022) | Relações de simulação e refinamento em compilação, inclusive concorrente. |
| Otimização e geração de código | Cytron et al. (1991), sobre SSA; Poletto e Sarkar (1999), sobre alocação linear de registradores; LLVM | Transformações e técnicas da implementação do compilador. |
| Concorrência e terminação | Jacobs et al. (ECOOP 2015); Reinhard e Jacobs (CAV 2021); Sewell et al. (CACM 2010) | Medidas de terminação, escalonamento justo e modelo x86-TSO. |
| Memória e algoritmos | Hoard (ASPLOS 2000); Mimalloc (APLAS 2019, citado nos agradecimentos); Bagwell, Ideal Hash Trees (2001) | Referências para estruturas e gerenciamento de recursos. |

Fontes: `rattle/RELATED_WORK.md` [6](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/RELATED_WORK.md) e agradecimentos do README [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md).

### 6.2. AnTT: teoria de tipos e mecanismos de prova

A bibliografia do AnTT associa diferentes componentes a trabalhos em teoria da computação e implementação de assistentes de provas:

- **Teoria de tipos cúbica cartesiana:** Angiuli, Brunerie, Coquand, Favonia, Harper e Licata, *Syntax and models of Cartesian cubical type theory* (MSCS, 2021), e a tese de Jonathan Sterling (2021).
- **Tipos indutivos superiores:** Cavallo e Harper, *Computational Higher Type Theory IV: Inductive Types* (arXiv:1801.01568), com versão relacionada publicada no POPL 2019; tese de Evan Cavallo (2021).
- **Casamento de padrões dependente:** Jesper Cockx, *Dependent pattern matching and proof-relevant unification* (2017); trabalhos de Cockx e Devriese e o artigo *Cubical Agda* de Vezzosi, Mörtberg e Abel (ICFP 2019).
- **Implementações e elaboradores:** cooltt, redtt, cctt, smalltt, Kado e literatura de elaboração de termos.
- **Resolvedores e táticas:** trabalhos sobre fechamento por congruência, estruturas union-find, combinação de procedimentos de decisão, exploração de alternativas e aprendizado a partir de conflitos.

A fonte oficial `antt/docs/sources.md` registra, inclusive, diferenças entre regras implementadas e as referências teóricas, e distingue resultados amparados por teoremas publicados de propriedades apenas esperadas. [7](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/sources.md)

## 7. Questões em aberto e futuro do projeto

O README enumera questões de pesquisa, não compromissos de entrega. Considerando que o repositório é apresentado como não mantido, tais pontos devem ser lidos como problemas em aberto:

| Questão | Lacuna atual |
|---|---|
| Sistema de efeitos | Unificar na linguagem de superfície os mecanismos relativos a IO, panic e não terminação. |
| Legibilidade de contratos | Tornar especificações compreensíveis para humanos sem exigir familiaridade prévia com AnTT. |
| Recursos | Expressar e demonstrar limites que excluam abortos por stack e heap. |
| Liveness e tempo constante | Ir além de terminação, incluindo propriedades de progresso e de canais laterais. |
| FFI | Compor teoremas de implementações em linguagens diferentes. |
| Kernels e ambientes freestanding | Viabilizar alvos sem ambiente convencional de espaço de usuário, modelagem de hardware e stubs específicos. |
| Novos alvos | Expandir além do alvo atualmente suportado, x86-64 Linux sem glibc. |
| Sistemas distribuídos | Generalizar garantias de um processo Linux para sistemas com múltiplos processos e componentes distribuídos. |
| Adoção incremental | Integrar a linguagem a grafos de crates Rust existentes e a outros ecossistemas. |
| Toolchain e pacotes | Superar a dependência do arranjo semelhante a monorepo com Bazel; o projeto não oferece registro de pacotes. |

Fonte: seção *Open questions* do README [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md).

## Conclusão

A contribuição conceitual de Rattle está em aproximar uma linguagem de sistemas familiar a desenvolvedores Rust de um processo no qual contratos são formalizados, obrigações são geradas e provas são examinadas, procurando estender sua validade até o código de máquina modelado.

A distinção decisiva é entre **verificar uma afirmação** e **garantir a adequação de tudo que participa de sua formulação e execução**. O projeto demonstra a preservação semântica de etapas de compilação sob hipóteses bem definidas, mas ainda confia na tradução da linguagem de superfície, em partes do AnTT, nas definições, na ferramenta executada e na correspondência do modelo com o ambiente real. Não assegura disponibilidade de recursos, propriedades temporais ou integração verificada com todo código externo.

No desenvolvimento assistido por IA, o valor da proposta está na possibilidade de separar a produção de código e provas da sua checagem mecanizada. Essa separação não substitui a revisão da especificação, a validação operacional nem a avaliação da base confiável. Rattle deve ser estudado como experimento de engenharia de alta garantia, e não adotado hoje como solução certificada para cargas de produção. [1](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) [4](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md) [5](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md)

## Referências oficiais

As sete fontes abaixo são os documentos consultados para a elaboração do artigo. As referências numeradas no texto apontam diretamente para eles.

1. ANTHROPIC. **Rattle — README.md**. Visão geral, arquitetura, demonstrações, considerações de segurança e questões em aberto. [GitHub](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md).
2. ANTHROPIC. **A guide to Rattle — rattle/docs/GUIDE.md**. Guia de linguagem, contratos, crates, provas, operadores e tipos lineares. [GitHub](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md).
3. ANTHROPIC. **AnTT: a primer for an agent that writes proofs — antt/docs/primer.md**. Teoria de tipos, comandos, termos de prova e táticas. [GitHub](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md).
4. ANTHROPIC. **Threat model — rattle/docs/THREAT_MODEL.md**. Resumo das garantias, pressupostos, base confiável e problemas conhecidos. [GitHub](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL.md).
5. ANTHROPIC. **Threat model — rattle/docs/THREAT_MODEL_DETAILS.md**. Detalhamento das garantias, teoremas, FFI, componentes confiados e limitações. [GitHub](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/THREAT_MODEL_DETAILS.md).
6. ANTHROPIC. **Related work — rattle/RELATED_WORK.md**. Referências e influências na implementação de Rattle. [GitHub](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/RELATED_WORK.md).
7. ANTHROPIC. **Sources — antt/docs/sources.md**. Referências teóricas e de implementação do AnTT. [GitHub](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/sources.md).

**Nota metodológica:** artigo de revisão documental, não uma auditoria independente. As referências apontam para o commit `3237c14` do repositório (17 de dezembro de 2026), o mesmo conteúdo da branch `main` consultada na data indicada; assim, os links não mudam se o repositório mudar. Os exemplos foram extraídos ou adaptados dos documentos e não foram recompilados neste trabalho. Os trabalhos acadêmicos foram contextualizados conforme os catálogos oficiais; não houve revisão independente dos artigos primários.

## Perguntas frequentes

**O que é o Rattle?**

É uma linguagem experimental de programação de sistemas, com sintaxe e modelo de propriedade próximos aos de Rust, que expressa propriedades de funções em contratos, transforma esses contratos em obrigações matemáticas e usa o assistente de provas AnTT para verificá-las. O desenho procura prolongar essa cadeia de garantias até o executável x86-64 Linux.

**O Rattle garante que o programa está correto?**

Não em sentido absoluto. A aceitação de uma prova não protege contra uma especificação inadequada, componentes confiados defeituosos ou interferência hostil no ambiente de build. O projeto ainda confia na tradução da linguagem de superfície, em partes do AnTT, nas definições, na ferramenta executada e na correspondência do modelo com o ambiente real.

**O que é a base computacional confiável (TCB) do Rattle?**

É o conjunto de componentes, definições e hipóteses cuja correção é necessária para interpretar a aceitação do programa como evidência válida: o AnTT, o frontend, as definições e a biblioteca padrão, o modelo x86/Linux, o driver, o binário rattle e seu bootstrap, e o build.

**Posso usar o Rattle em produção?**

Não. Rattle é apresentado pela Anthropic como um preview de pesquisa, sem manutenção e sem aceitação de contribuições. O projeto não foi auditado para segurança, e a própria equipe desaconselha o uso em produção de Rattle e AnTT.

**Qual a relação do Rattle com código gerado por IA?**

O objetivo não é tornar a saída de um LLM intrinsecamente confiável, mas submetê-la a uma verificação mecanizada, com uma base de confiança relativamente pequena. A separação entre produzir código e provas e checá-los não substitui a revisão da especificação, a validação operacional nem a avaliação da base confiável.

*© 2026 Maurício Yokoyama Issei. Conteúdo citável com atribuição (fair use educacional).*
