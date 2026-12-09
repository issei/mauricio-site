---
id: POS-001
titulo: Posicionamento orientado à arquitetura de soluções
data: 2026-12-09
leitor: Issei e agentes que editam o perfil público
padrao_de_redacao: ptbr-controlado
---

# Posicionamento orientado à arquitetura de soluções

## 1. Objetivo

Levar a identidade pública de "Tech Lead" para "atuação orientada à arquitetura de soluções", com mínima intervenção.
Regra fixa: o site não apresenta como atual um cargo que o autor ainda não assumiu. O cargo atual continua "Tech Lead".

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
