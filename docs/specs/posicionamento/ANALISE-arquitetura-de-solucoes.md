---
id: POS-001
titulo: Posicionamento orientado à arquitetura de soluções
data: 2026-12-09
atualizado: 2027-01-02
leitor: Issei e agentes que editam o perfil público
padrao_de_redacao: ptbr-controlado
---

# Posicionamento orientado à arquitetura de soluções

## 1. Objetivo

Levar a identidade pública de "Tech Lead" para "atuação orientada à arquitetura de soluções", com mínima intervenção.
Regra fixa: o site não apresenta como atual um cargo que o autor ainda não assumiu. O cargo atual continua "Tech Lead".

> Revisão de 2027-01-01: o Issei anunciou o cargo de Arquiteto de Soluções no Itaú Unibanco, a partir de janeiro de 2027. A regra acima continua; o cargo atual agora é esse. Veja a seção 7.

## 2. O que já sustenta o posicionamento e fica como está

| Onde | Evidência |
| :-- | :-- |
| Home, abertura | "Engenharia de software, arquitetura em produção e agentes de IA." |
| Home, marco 2024–hoje | "Arquitetura, IA aplicada, engenharia de agentes e ensino" |
| Home, cena 03 | "Desenho para que outra pessoa consiga operar." |
| `cv.json`, experiência atual | Competência "Arquitetura de Soluções"; "arquiteturas de integração on-premise e AWS" |
| `llms.txt` | "liderança técnica e arquitetura de soluções" |
| Projetos e estudos | Engenharia de Agentes de IA, Agent Ready, Case Agents, Digital Workplace agêntico |
| Linha do tempo da Carreira | "Tech Lead · Rede, desde 2018": fato atual, fica |

## 3. O que estava desalinhado

1. O título do `cv.json` ("Tech Lead | Especialista em Análise de Sistemas") é a fonte do `jobTitle` do JSON-LD em todas as páginas e do título da Carreira. "Análise de Sistemas" descreve o início da carreira, não o foco de hoje.
2. O título da home ("Tech Lead | Salesforce, AWS, APIs") posiciona por ferramenta. É a linha que aparece no buscador e no compartilhamento.
3. O resumo da Carreira abre com "Sou especialista em Análise de Sistemas" e não cita IA.
4. O subtítulo da Carreira usa "soluções robustas e inovadoras" e não cita arquitetura.
5. Dois textos usam "Arquiteto" como cargo: o rodapé de `/apresentacao` e o `agent-card.json`.
6. O `server-card.json` descreve o autor só por ferramentas, sem arquitetura nem IA.

## 4. Alterações

| Item | Antes | Depois |
| :-- | :-- | :-- |
| `cv.json` Titulo (propaga ao `jobTitle`) | Tech Lead \| Especialista em Análise de Sistemas | Tech Lead \| Arquitetura de Soluções, Engenharia de Software e IA |
| `cv.json` ResumoHero | ...liderança técnica, com foco em soluções robustas e inovadoras em Salesforce, AWS e APIs. | ...liderança técnica e arquitetura de soluções, com foco em Salesforce, AWS, APIs e IA aplicada. |
| `cv.json` Resumo, 1º parágrafo | Sou especialista em Análise de Sistemas com... | Atuo em arquitetura de soluções, engenharia de software e liderança técnica, com... Desde 2024, aplico essa base à IA e à engenharia de agentes. |
| Título da home | Tech Lead \| Salesforce, AWS, APIs | Arquitetura de soluções, engenharia e IA |
| Descrição da Carreira | ...e liderança técnica, com foco em Salesforce, AWS e APIs. | ...liderança técnica e arquitetura de soluções, com foco em Salesforce, AWS, APIs e IA. |
| `cv-for-ai.md` | Mesmo título e resumo antigos | Mesmo texto novo do `cv.json` |
| Rodapé de `/apresentacao` | Tech Lead e Arquiteto de Soluções de IA | Tech Lead, com atuação em arquitetura de soluções de IA |
| `agent-card.json` | (Tech Lead e Arquiteto) | (Tech Lead com atuação em arquitetura de soluções) |
| `server-card.json` | Tech Lead with 20+ years ... Salesforce, AWS, APIs and SRE | Tech Lead focused on solution architecture ... and applied AI |

O resto é consequência dos geradores: `jobTitle` nas páginas, `curriculo.md`, `llms-full.txt`, `dateModified` da home e da Carreira, e os espelhos `/en/`.

## 5. Revisão metacognitiva: o que ficou de fora

| Proposta descartada | Motivo |
| :-- | :-- |
| Anunciar o novo time ou a data de início | Cargo ainda não assumido. Anúncio é decisão do autor e do empregador. |
| Trocar "Tech Lead" por "Arquiteto" | Seria cargo que o autor não tem hoje. |
| Acrescentar "arquitetura de soluções" na meta `keywords` | Buscadores ignoram essa meta. Sem benefício comprovável. |
| Reescrever a abertura da home | Já diz "arquitetura em produção". Mudança seria cosmética. |
| Mudar marcos, experiências, recomendações e cursos | Registro histórico. "Tech Lead · Rede" é fato atual. |
| Mudar páginas que citam "Tech Leads" como público | Falam do leitor, não do autor. |
| Mudar `lifeos` ("A vida de um Tech Lead") | Peça narrativa datada. |
| Mudar `public/seo-aeo.jsonld.html` | Arquivo órfão, fora do sitemap e sem link. Candidato a remoção em outra mudança. |

## 6. Verificação

- `tests/identidade.test.mjs`: um só `jobTitle`, igual ao `cv.json`.
- Geradores com `--check` em dia; `audit-site --strict` sem erro.
- Espelhos `/en/` gerados por `npm run i18n:sync` na máquina local.

## 7. Revisão de 2027-01-01: Arquiteto de Soluções no Itaú Unibanco

Pedido do Issei (2027-01-01): atualizar o site para a transição de Tech Lead na Rede para Arquiteto de Soluções no Itaú Unibanco, a partir de janeiro de 2027.

### 7.1 Fatos e inferências

| Item | Situação | Fonte |
| :-- | :-- | :-- |
| Cargo novo: Arquiteto de Soluções | Confirmado | Pedido do Issei |
| Empresa: Itaú Unibanco | Confirmado | Pedido do Issei |
| Início em janeiro de 2027 | Confirmado (mês) | Pedido do Issei |
| Tech Lead na Rede desde fevereiro de 2018 | Confirmado | `cv.json` |
| Fim do período na Rede em dezembro de 2026 | Inferência | Deduzido do início em janeiro de 2027 |
| Local "São Paulo, SP, Brasil" do cargo novo | Inferência | Igual ao da Rede; modelo de trabalho omitido |
| Atribuições, time, senioridade e resultados do cargo novo | Não informado | Nada foi escrito |
| Forma do vínculo (transferência, nova contratação) | Não informado | O site não diz nada sobre isso |

### 7.2 Regras

1. O site diz o cargo, a empresa e o mês de início. Não diz atribuições, conquistas nem senioridade do cargo novo.
2. O site não diz "saí", "fui contratado" nem "fui transferido". A Rede aparece como período encerrado em 2026, sem motivo.
3. A página do estudo Digital Workplace continua sem citar Itaú (`tests/digital-workplace.legal.test.mjs`). O `jobTitle` de todas as páginas não leva o nome da empresa. O `worksFor` só existe na ProfilePage (home e Carreira).
4. O texto da home continua sem "soluções" na narração (`tests/home.fatos.test.mjs`). O cargo aparece no marco da sessão 02 e na descrição da página.

### 7.3 Alterações

| Onde | Depois |
| :-- | :-- |
| `cv.json` Titulo (propaga ao `jobTitle`) | Arquiteto de Soluções \| Engenharia de Software, Integração e IA |
| `cv.json` ResumoHero e Resumo | Cargo atual, período na Rede e foco em visão sistêmica, decisões técnicas e alinhamento entre negócio e tecnologia |
| `cv.json` Habilidades | Grupo novo "Arquitetura" (Arquitetura de Soluções, Arquitetura de Integração, Visão Sistêmica, Decisões de Arquitetura, API First) |
| `cv.json` Experiencia | Item novo Itaú Unibanco, "jan de 2027 – o momento"; Rede "fev de 2018 – dez de 2026 (8 anos e 11 meses)" |
| Home (`home.data.mjs`) | Subtítulo, frase da história e marcos 2018–2026 e 2027–hoje |
| Linha do tempo (`gen-portfolio.mjs`) | `FIM_DA_ESCALA` 2028; rótulo "cargo atual" |
| `pages.mjs` | Descrição e palavras-chave da home e da Carreira |
| `cv-for-ai.md`, `llms.txt` (`gen-llms.mjs`) | Cargo atual e período na Rede |
| Rodapé de `/apresentacao`, `agent-card.json`, `server-card.json`, `agent-catalog` | Arquiteto de Soluções |
| `scripts/i18n/glossario.py` | Título e cargo em inglês fixos, para o Argos não cortar o "\|" |

### 7.4 O que ficou como está

| Item | Motivo |
| :-- | :-- |
| Resultados, projetos STAR, recomendações e certificações | Registro histórico |
| "Tech Lead" no encerramento de `/devin` e em `/knowledge-os-presentation` | Apresentações datadas |
| Páginas que citam "Tech Leads" como público | Falam do leitor |
| Resumo da linha do tempo "em N empresas" | Exigido por RF-F9 e pelo teste; conta os itens de `Experiencia` |

## 8. Revisão de 2027-01-02: Arquiteto de Soluções Sênior

Pedido do Issei (2027-01-02): a identidade profissional é "Arquiteto de
Soluções Sênior". O propósito do site é educação e compartilhamento de
conhecimento. Esta seção substitui a regra 7.2.1 só no item senioridade.

| Item | Situação | Fonte |
| :-- | :-- | :-- |
| Cargo: Arquiteto de Soluções Sênior | Confirmado | Diretrizes do Issei, 2027-01-02 |
| Empresa na abertura da home | Não. Só na história e no currículo | Diretrizes do Issei |
| Rede: Tech Lead de fev/2018 a ago/2026; Desenvolvedor de set/2026 a dez/2026 | Confirmado | Respostas do Issei, 2027-01-02 |
| Motivo da mudança para Desenvolvedor | Informado, não publicado | O Issei decide se entra no texto |

Alterações: `cv.json` (`Titulo`, `Resumo`, cargo e descrição dos itens Itaú
Unibanco e Rede), `cv-for-ai.md`, abertura da home (SDD-nova-home §15), `gen-llms.mjs`,
`agent-card.json`, `server-card.json`, rodapé de `/apresentacao`, descrições
em `pages.mjs` e glossário do Argos ("Senior Solutions Architect").
