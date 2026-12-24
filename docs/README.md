# Índice da documentação

Comece pelo [`AGENTS.md`](../AGENTS.md): ele diz quem manda em quê. Esta página diz onde cada assunto está.
**Tipo:** *norma* se segue; *spec* descreve uma parte do site; *estudo* informa; *histórico* só explica o passado.

## Regras do site

| Documento | Tipo | Assunto |
| :-- | :-- | :-- |
| [`specs/ARCHITECTURE.md`](specs/ARCHITECTURE.md) | norma | Partes do site, fluxo do conteúdo e decisões |
| [`specs/STYLE_GUIDE.md`](specs/STYLE_GUIDE.md) | norma | Cores, tipografia e componentes |
| [`a11y/`](a11y/A11Y.md) | norma | Protocolo de acessibilidade e guias por componente |
| [`ARTEFATOS-GERADOS.md`](ARTEFATOS-GERADOS.md) | norma | O que é gerado, por qual script e de qual fonte |
| [`specs/PAGE_SPEC_TEMPLATE.md`](specs/PAGE_SPEC_TEMPLATE.md) | norma | Modelo da spec de página |
| [`specs/TESTING_GUIDE.md`](specs/TESTING_GUIDE.md) | norma | Que teste escrever e como rodar |
| [`specs/QUALITY_GATE_PARALELO.md`](specs/QUALITY_GATE_PARALELO.md) | spec | Como o gate divide o trabalho |
| [`specs/CICD_OIDC.md`](specs/CICD_OIDC.md) | norma | Deploy, retorno a uma release e acesso à AWS |
| [`specs/ASSETS_GUIDE.md`](specs/ASSETS_GUIDE.md) | norma | Imagens, áudio, vídeo e PDF |
| [`specs/SEO_ANALYTICS.md`](specs/SEO_ANALYTICS.md) | norma | SEO, analytics e consentimento |
| [`decisions/`](decisions/) | norma | Decisões de arquitetura (ADR). As de uma página ficam na pasta da página |

## Recursos do site

| Documento | Tipo | Assunto |
| :-- | :-- | :-- |
| [`specs/evolucao-v2/`](specs/evolucao-v2/README.md) | spec | Evolução v2.0: lotes, critérios e estado |
| [`specs/arquitetura-informacao/`](specs/arquitetura-informacao/SDD-F1-F1b.md) | spec | Catálogo, cabeçalho, natureza, temas, vídeos e busca |
| [`specs/pages/`](specs/pages/) | spec | Uma pasta por página |
| [`specs/editorial/`](specs/editorial/EDITORIAL-LAYER.md) | spec | Orientação de leitura e revisão de texto |
| [`specs/elementos-visuais/`](specs/elementos-visuais/SDD-elementos-visuais.md) | spec | Retrato, capas e imagens |
| [`specs/transicoes/`](specs/transicoes/SDD-transicoes-entre-paginas.md) | spec | Transição entre páginas |
| [`specs/feed-rss/`](specs/feed-rss/SDD-feed.md) | spec | Feed RSS e avisos |
| [`specs/fde/`](specs/fde/SDD-FDE.md) | spec | Cases STAR-FDE |
| [`specs/posicionamento/`](specs/posicionamento/ANALISE-arquitetura-de-solucoes.md) | estudo | Posicionamento profissional |
| [`specs/a11y-first/`](specs/a11y-first/product-spec.md) | spec | Plano e auditorias de acessibilidade |
| [`specs/CERT_MCP_DEVELOPER_BLUEPRINT.md`](specs/CERT_MCP_DEVELOPER_BLUEPRINT.md) | histórico | Inclusão de um certificado no currículo |

## Site para agentes de IA

| Documento | Tipo | Assunto |
| :-- | :-- | :-- |
| [`AGENT_READINESS.md`](AGENT_READINESS.md) | norma | Base de conhecimento: o que os verificadores exigem |
| [`specs/AGENT_READINESS_POR_PAGINA.md`](specs/AGENT_READINESS_POR_PAGINA.md) | spec | Markdown, OAuth e WebMCP em cada página |
| [`specs/OAUTH_PROTECTED_RESOURCE.md`](specs/OAUTH_PROTECTED_RESOURCE.md) | spec | Metadados de recurso protegido |
| [`specs/spec-agent-readiness-mauricio-issei.md`](specs/spec-agent-readiness-mauricio-issei.md) | histórico | Pedido original |
| [`specs/spec-agent-readiness-v2-mauricio-issei.md`](specs/spec-agent-readiness-v2-mauricio-issei.md) | histórico | Segundo pedido |
| [`DNS_AID_SETUP.md`](DNS_AID_SETUP.md) | spec | Descoberta por DNS no Route 53 |

## LifeOS / Terminal Evolutivo

Outro produto, com regras próprias, publicado em `public/lifeos.html`. **As regras dele não valem para o site.**

| Documento | Tipo | Assunto |
| :-- | :-- | :-- |
| [`specs/lifeos/`](specs/lifeos/000-INDEX.md) | spec | Árvore de especificações do LifeOS |
| [`gdd-lifeos-terminal-evolutivo.md`](gdd-lifeos-terminal-evolutivo.md) | estudo | Documento de concepção, para leitura humana |

## Estudos, referências e histórico

| Documento | Tipo | Assunto |
| :-- | :-- | :-- |
| [`references/`](references/) | estudo | Textos-fonte de páginas |
| [`I18N_TERMINOLOGIA_ARGOS.md`](I18N_TERMINOLOGIA_ARGOS.md) | estudo | Termos técnicos no tradutor |
| [`s3-migration/`](s3-migration/MANUTENCAO.md) | norma | Arquivos mantidos à mão em `static/` |
| [`governance/`](governance/correcoes-finais-2026-11-13.md) | histórico | Correções de 13/11/2026 e fontes únicas |
| [`git-history-cleanup/`](git-history-cleanup/PLANO.md) | histórico | Limpeza do histórico do Git |
| [`arquivo/`](arquivo/README.md) | histórico | Documentos substituídos |
