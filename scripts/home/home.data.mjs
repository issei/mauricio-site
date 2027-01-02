// Textos e dados da home "O pensamento em prática" (SDD-nova-home §13, revisão 7; §14; §15, revisão 8).
// O gerador (scripts/home/gen-home.mjs) junta isto com o cv.json, o ecosystem.nav.yaml e as imagens.
// Fatos verificados por tests/home.fatos.test.mjs: marcos (cv.json), princípios (/engenharia-agentes-ia),
// etapas do gate (scripts/quality-gate.mjs) e teses (página de cada projeto).

export const ABERTURA = {
  mensagem: ['Da incerteza à especificação.', 'Da especificação à produção.'],
  // Revisão 8 (Issei, 2027-01-02): o cargo vem do cv.json (Experiencia[0].Cargo), sem a empresa.
  sub: 'Mais de 20 anos de experiência em engenharia de software, integração de sistemas e liderança técnica.',
  contexto: 'Investigo, construo e compartilho conhecimento sobre arquitetura, tecnologia e inteligência artificial.',
};

/** Título da S01 só para tecnologia assistiva (§15.3) e legenda do terminal do gate. */
export const METODO = { titulo: 'Meu método de trabalho', legendaGate: 'Execução real do gate deste site' };

/** Cena 02: a pergunta, as partes e a síntese. */
export const PERGUNTA = {
  texto: 'Como tirar do time o trabalho manual?',
  partes: [['Quem vai operar?', 'Runbook · Plantão'], ['O que pode falhar?', 'Incidentes · Logs'], ['Como saber se funciona?', 'Aceite · Métricas']],
  sintese: 'Só automatizo o que alguém consegue operar, ver falhar e medir.',
};

/** Cena 03: etapas do `npm run gate` que passaram numa execução neste repositório (nomes de scripts/quality-gate.mjs). */
export const ETAPAS_DO_GATE = ['build', 'espelhos /en/ em dia', 'artefatos gerados em dia', 'coerência global do site', 'orçamento de performance'];

/** Cena 04: estados de um incidente, sem horário nem número. */
export const INCIDENTE = ['Incidente aberto', 'Serviço estabilizado', 'Causa raiz encontrada'];

/** Cena 05: títulos exatos dos dez princípios de src/engenharia-agentes-ia.html. */
export const ESTUDO = {
  titulo: 'Engenharia de Agentes de IA',
  href: '/engenharia-agentes-ia.html',
  principios: ['O LLM é um componente, não o piloto', 'Determinismo é invariante testável', 'Separe o Cérebro da Vitrine', 'Determinístico-primeiro', 'Contratos rígidos em toda fronteira', 'Isole as camadas epistêmicas', 'Abrace o Mundo Aberto', 'Governe o orçamento com ledgers', 'Governança fail-closed', 'Explique, não exponha o número'],
};

/** Narração de cada cena: [dimensões, frase, segunda frase opcional]. */
export const NARRACAO = {
  '02a': ['Escutar · Investigar · Estudar', 'Quase tudo começa com uma pergunta. Antes de responder, desmonto a pergunta e estudo cada parte.'],
  '02b': ['Sintetizar · Aprender', 'Depois fecho as fontes e explico do zero. É aí que separo o que entendi do que só li.'],
  '03': ['Projetar · Construir · Validar', 'Desenho para que outra pessoa consiga operar. Construo em passos pequenos, e o teste diz se está certo.'],
  '04': ['Sustentar · Orquestrar · Evoluir', 'Na crise, o tempo conta. Com o time, primeiro estabilizo; depois investigo a causa raiz.', 'A causa vira a próxima pergunta.'],
  '05': ['Integrar · Ensinar · Compartilhar', 'O que consigo explicar, publico. Ensinar consolida o que aprendi.'],
};

/**
 * Sessão 02: marcos. `fonte` diz de onde vem o fato no cv.json (o teste confere ano e empresa);
 * `texto` é a redação aprovada pelo Issei na revisão 5 (durações arredondadas).
 */
export const HISTORIA = {
  frase: 'Comecei escrevendo código. Com o tempo, passei a responder também por times, contratos e sistemas em produção, em meios de pagamento, serviços financeiros e seguros. Agora, como arquiteto, olho o sistema inteiro e as decisões que ligam o negócio à tecnologia.',
  marcos: [
    { anos: '1997', texto: 'Curso técnico em processamento de dados', fonte: { formacao: 'Colégio Guarani' } },
    { anos: '2003–2012', texto: '9 anos como Analista de Desenvolvimento na Sysgen', fonte: { empresa: 'Sysgen' } },
    { anos: '2012–2017', texto: '6 anos em Sustentação e Inovação na Indra', fonte: { empresa: 'Indra' } },
    { anos: '2018–2026', texto: '9 anos em Sustentação, como Tech Lead e, no fim, Desenvolvedor na Rede', fonte: { empresa: 'Rede' } },
    // Marco de estudo, não de vínculo (§15.4): o texto diz isso, não só o estilo.
    { anos: 'desde 2024', texto: 'Em paralelo: arquitetura, IA aplicada, engenharia de agentes e ensino', tema: true },
    { anos: '2027–hoje', texto: 'Arquiteto de Soluções Sênior no Itaú Unibanco', fonte: { empresa: 'Itaú Unibanco' }, atual: true },
  ],
};

/** Sessão 03. Os recentes também são destinos da família de transição `destinos` (RF-VT-38). */
export const IDEIAS = {
  frase: 'As ferramentas mudaram; as perguntas, não.',
  texto: 'Hoje estudo agentes de IA perguntando o mesmo de sempre: quem vai operar, o que pode falhar, como saber se funciona. Escrevo e gravo o que ainda estou tentando entender.',
  mesa: [
    { img: 'estados', alt: 'Figura 3 de Formulação de problemas: os estados do conhecimento', contem: true },
    { img: 'estudo', alt: 'Título do ensaio: Quando a curiosidade deixa de ser conteúdo e vira investigação' },
    { img: 'videos', alt: 'Título da página de vídeos: Assista, leia e confira as fontes' },
  ],
};

/**
 * Sessão 04 (§13.5 e §15.5): cada cartão tem quatro dimensões. A Decisão é a tese da revisão 7.
 * `origem` de cada dimensão: frases que existem na página do projeto (tests/home.fatos.test.mjs).
 * A ordem dos projetos segue o YAML.
 */
export const DIMENSOES = [['problema', 'Problema'], ['decisao', 'Decisão'], ['evidencia', 'Evidência'], ['aprendizado', 'Aprendizado']];
export const PROJETOS = {
  texto: 'Projetos autorais, da concepção à operação. Em cada um: o problema, a decisão, a evidência e o que aprendi.',
  cartoes: {
    acessibilidade: {
      titulo: 'Acessibilidade', dims: 'validar · sustentar', alt: 'Placar da página Acessibilidade: 207 ocorrências na primeira medição e 0 no gate automatizado',
      problema: ['Uma interface pode passar no teste e ainda bloquear quem usa teclado, leitor de tela ou zoom.', ['Uma interface pode passar no teste e ainda bloquear alguém']],
      decisao: ['Uma catraca no gate impede que a dívida de acessibilidade detectável volte a subir.', ['Catraca no gate']],
      evidencia: ['207 ocorrências na primeira medição automática, em 3 de outubro de 2026, e 0 no gate em 5 de outubro, fora de 7 páginas utilitárias. Nenhum teste com leitor de tela real até agora.', ['ocorrências na primeira medição automática (2026-10-03)', 'fora das 7 páginas utilitárias com exceção registrada (2026-10-05)', 'testes com leitor de tela real']],
      aprendizado: ['Zero no gate automatizado não significa ausência de barreiras. A verificação humana continua pendente.', ['Isso não significa ausência de barreiras de acessibilidade', 'Nenhuma pessoa testou o site com leitor de tela']],
    },
    'case-agents': {
      titulo: 'Case Agents', dims: 'investigar · projetar', alt: 'Métricas do benchmark do Case Agents: 0 execuções incorretas em 20 queries',
      problema: ['Um agente bancário precisa escolher 2 ferramentas entre 285. A ferramenta errada pode alterar o cadastro de quem só fez uma pergunta.', ['escolhe 2 ferramentas entre 285', 'o agente altera o cadastro de quem só perguntou']],
      decisao: ['Uma barreira de quatro camadas antes da execução, porque a tool errada não é uma aproximação aceitável.', ['A tool errada não é uma aproximação aceitável']],
      evidencia: ['No benchmark do MVP, as execuções incorretas caíram de 7 para 0, com 72 testes e nenhum pulado. Não é medida de produção.', ['levou 7 execuções incorretas a zero', '72 passed, 0 skipped', 'não é precisão do sistema em produção']],
      aprendizado: ['O problema era o catálogo, não a vetorização. Leitura e escrita sobre o mesmo objeto só se separam por uma restrição declarada.', ['O catálogo é o problema, não a vetorização', 'precisa ser uma restrição semântica declarada']],
    },
    'agent-ready': {
      titulo: 'Agent Ready', dims: 'construir · ensinar', alt: 'Placar do IsItAgentReady: 16 checks aprovados e 0 reprovados',
      problema: ['Um agente de IA chega sem sessão, sem layout e sem contexto, e não sabe o que o site oferece.', ['que chega sem sessão, sem layout e sem contexto', 'O que um agente não consegue fazer no seu site hoje']],
      decisao: ['Descoberta, formatos e contratos publicados para que agentes consigam usar este domínio.', ['Agent Readiness']],
      evidencia: ['16 checks aprovados, 0 reprovados e 6 neutros no IsItAgentReady, em 7 de setembro de 2026. Em Markdown, uma página cai de 197 KB para 3,7 KB.', ['Medido em 7 de setembro de 2026', '16 verificados, seis não avaliados', 'responde 197 KB de HTML', 'ocupa 3,7 KB']],
      aprendizado: ['Um score 100 não prova que o agente consegue agir. O contrato publicado é uma promessa, e quem a cumpre é o serviço.', ['O que um score 100 não prova', 'o contrato que você publica é uma promessa, e quem a cumpre é o serviço']],
    },
    'boutique-empresarial-showcase': {
      titulo: 'Boutique Empresarial', img: 'boutique', dims: 'projetar · orquestrar', alt: 'Os 4 pilares da engenharia do projeto Boutique Empresarial',
      problema: ['Um funil de diagnóstico gratuito, com formulário de 7 etapas, sem servidor dedicado para manter.', ['Funil de Conversão de 7 Etapas', 'custos de infraestrutura de servidores dedicados']],
      decisao: ['Site estático, especificação antes do código e um pipeline agêntico com gate determinístico.', ['Quality Gate Determinístico']],
      evidencia: ['O deploy só sai com o gate verde: build, testes Playwright em Chromium, Firefox e WebKit e auditoria de acessibilidade com axe.', ['bloqueia o deploy', 'Chromium, Firefox, WebKit', 'axe-core']],
      aprendizado: ['Modelo caro decide, modelo barato executa, o gate arbitra.', ['Modelo caro decide, modelo barato executa, o gate arbitra']],
    },
  },
  cta: { texto: 'Conheça meus projetos →', href: '/catalogo.html#projetos' },
};

export const CONTATO = { convite: 'Se algum destes temas despertou sua curiosidade, vamos trocar conhecimentos e experiências.' };

/** Retrato: a foto real (assets-fonte/retrato.jpg, job `retrato` do gen-imagens). */
export const RETRATO = {
  alt01: 'Retrato de Maurício Yokoyama Issei, de óculos e blazer azul, sorrindo',
  alt02: 'Maurício Yokoyama Issei sorrindo, em retrato',
};

/** Diagrama da cena 03. */
export const DIAGRAMA = { img: 'diagrama', alt: 'Diagrama da arquitetura de descoberta em cinco camadas, da página Agent Ready' };
