# Especificação de evolução do mauricio.issei.com.br

**Versão:** 2.0 · **Data:** 24/12/2026  
**Responsável pelas decisões:** Maurício Yokoyama Issei  
**Consolidação:** revisão assistida por IA a partir do diagnóstico e das orientações do autor.  
**Status:** especificação proposta para revisão e implementação incremental — não implementada  
**Repositório:** [issei/mauricio-site](https://github.com/issei/mauricio-site)  
**Baseline da avaliação:** commit `e52511b` (20/12/2026), com conferência pontual da branch principal em 24/12/2026.

## 1. Resumo executivo

O site deve evoluir de um conjunto de páginas autorais e vídeos organizados em seções para um ecossistema de conhecimento acessível, coerente, navegável e consumível tanto por pessoas quanto por agentes de IA. A evolução deve preservar a identidade profissional do autor, sua produção intelectual, a arquitetura existente e as decisões já consolidadas.

A especificação estabelece dois eixos complementares:

1. **Engenharia e governança agêntica:** eliminar divergências entre regras escritas e implementação real, reduzir o custo de manutenção, proteger mudanças sensíveis e manter a publicação rápida.
2. **Arquitetura da informação e experiência de descoberta:** unificar páginas e vídeos por tema, melhorar a busca, explicitar metadados e construir percursos de leitura sem multiplicar categorias.

A decisão central sobre entrega é deliberadamente distinta de um pipeline corporativo tradicional: **falhas funcionais, de conteúdo, acessibilidade ou compatibilidade podem ser descobertas após a publicação e corrigidas posteriormente; riscos de segurança, perda irreversível e alterações destrutivas de infraestrutura não podem ser tratados dessa forma.** O Quality Gate completo continuará sendo executado, mas não será dependência do deploy regular.

### 1.1 Decisões consolidadas

| ID | Decisão |
| --- | --- |
| D1 | Adotar a opção B: temas como portas de entrada do acervo, com catálogo compacto. |
| D2 | Usar trilhas como percursos editoriais de leitura, não como nova taxonomia. Os quatro percursos iniciais são propostas de curadoria a revisar. |
| D3 | Priorizar deploy produtivo rápido, com verificações prévias restritas a build, segurança, integridade operacional e reversibilidade; regressão completa assíncrona. |
| D4 | Consolidar a memória de manutenção em `knowledge/`, com regras de atualização e indicação clara do que é normativo. Arquivar material obsoleto sem apagar histórico relevante. |
| D5 | Preservar menu, dez temas, arquitetura MPA, URLs públicas, identidade visual e conteúdo autoral, salvo decisão específica posterior. |
| D6 | Separar regras independentes de ferramenta das adaptações particulares de Claude Code e de outros agentes. |

D1–D4 representam as escolhas convergentes na avaliação e na decisão do autor sobre deploy. D5 e D6 formalizam a preservação e a portabilidade recomendadas, sem aprovar alterações de infraestrutura. Os detalhes de implementação e as metas operacionais indicadas como provisórias não constituem decisões previamente tomadas pelo autor.

## 2. Escopo, princípios e limites

### 2.1 Escopo

- Reorganização do protocolo de manutenção, skills, geração de artefatos, memória dos agentes, fluxo de revisão e deploy.
- Metadados, catálogo, páginas temáticas, trilhas, busca, continuação de leitura, breadcrumbs, seletor de idioma e correção de sobreposição do controle de cookies.
- Preservação e verificação da integração entre conteúdo público, versões em inglês, dados estruturados, RSS, sitemap, Markdown público, índices de busca e mecanismos de descoberta agêntica.
- Melhoria incremental dos testes e da observabilidade da publicação, sem converter o site em outro produto.

### 2.2 Fora do escopo

- Reescrever artigos, reformular o portfólio ou alterar a identidade visual global.
- Trocar framework, arquitetura de hospedagem, provedor de IA, mecanismo de tradução ou infraestrutura sem especificação e aprovação separadas.
- Redefinir os dez temas, alterar URLs canônicas ou suprimir conteúdo existente.
- Introduzir backend, CMS, banco de dados ou busca remota como requisito desta evolução.
- Obrigar o autor a aguardar o Quality Gate completo antes de publicar mudanças comuns.
- Implantar recursos cloud, ampliar permissões ou executar alterações destrutivas com base apenas neste documento.

### 2.3 Princípios de engenharia

- **Spec-driven:** especificação e critérios de aceite precedem mudanças de comportamento.
- **Fonte única por domínio:** dados editoriais e relações têm origem identificável; artefatos derivados são gerados.
- **Risco proporcional:** entrega rápida para mudanças reversíveis; controles reforçados para mudanças de segurança e infraestrutura.
- **Falhas observáveis e recuperáveis:** a ocorrência de uma regressão não é aceitável como estado permanente, mas não precisa bloquear o deploy comum.
- **Portabilidade:** regras e comandos centrais utilizáveis em clone limpo, localmente e em ambientes agênticos.
- **Acessibilidade e resiliência:** preservação do compromisso WCAG 2.2 AA, da navegação sem JavaScript onde aplicável e das políticas de privacidade.
- **Evolução incremental:** reutilizar geradores, componentes, páginas e workflows existentes; evitar duplicação e abstrações sem necessidade.

## 3. Diagnóstico e grau de validação

A avaliação original registrou os achados abaixo no baseline. Parte deles foi confirmada em leitura direta de arquivos do GitHub; os demais permanecem registrados como evidências do levantamento original, a reproduzir antes da implementação quando necessário.

| ID | Achado | Evidência / situação |
| --- | --- | --- |
| A01 | Deploy e gate disparam separadamente na main | Confirmado nos dois workflows. Não é, por si só, defeito diante de D3; faltam garantias explícitas de segurança e recuperação. |
| A02 | A checagem de atualidade do relatório de acessibilidade diverge entre clone completo e raso | Relatado no levantamento: tradução em `src/en/` posterior ao relatório; reproduzir com histórico antes de corrigir. |
| A03 | Hook Stop não detecta arquivos novos/não rastreados nem alterações fora de src | Confirmado: `git diff --name-only HEAD -- src`. |
| A04 | Saída de falha do hook não chega integralmente ao agente | Levantamento registrou diagnóstico em stdout; confirmar o contrato de hooks e testar retorno em stderr. |
| A05 | Checagem de tradução no hook exige capacidade local indisponível em alguns ambientes | Confirmada existência da etapa i18n no gate; disponibilidade de Argos deve ser verificada por ambiente. |
| A06 | Guard de gerados protege apenas dist, lockfile e .env | Confirmado no script; configuração cobre apenas Write/Edit. Não é uma fronteira de segurança. |
| A07 | Regra de permissão Bash de scripts pode não corresponder aos comandos desejados | Padrão atual confirmado. Semântica e correção devem ser testadas na versão do agente em uso. |
| A08 | Skills antigas induzem manutenção incorreta | Confirmado: new-page orienta edição de catálogo gerado; ship-page orienta push direto; patterns descreve arquivos/padrões antigos. |
| A09 | Documentação normativa e memória apresentam drift | Confirmado parcialmente: ECOSYSTEM.md descreve v2.0.0, YAML declara v2.3.0; demais inconsistências listadas na avaliação original. |
| A10 | Manutenção exige muitos passos manuais | Package.json não contém comando agregado de geração. Levantamento cita 14 geradores, contagens fixas e múltiplas rodadas de tradução. |
| A11 | Acervo separado por formato; descoberta insuficiente | Levantamento: 79 vídeos com artigo; catálogo longo, sem tempo de leitura/data; métricas não reexecutadas nesta revisão. |
| A12 | Busca não indexa conteúdo semântico suficiente | Confirmado no gerador: título, resumo, tema e campos limitados; cabeçalhos/glossário ainda não entram. |
| A13 | Recomendações de leitura concentram destinos | Confirmado desempate pela ordem do YAML no gerador; distribuição quantitativa vem do levantamento original. |
| A14 | Idioma pouco descobrível e controle de cookies sobrepõe texto | Levantamento de interface, ainda não reproduzido nesta revisão. |

O relatório original citou 60 merges via PR (53 em branches `claude/project-thread-*`), o commit `658b145` como indício de ingresso sem PR, e o PR #258 com 92 arquivos tocados. Esses números são históricos, não metas. Um commit aparentemente direto não prova a ausência de proteção de branch nem a origem do merge; consultar regras, permissões e histórico de Actions antes de concluir.

## 4. Arquitetura-alvo da governança agêntica

### 4.1 Responsabilidades e hierarquia

| Camada | Responsabilidade | Artefato |
| --- | --- | --- |
| Normativa | Princípios, limites, aprovações, fluxo obrigatório e precedência | `AGENTS.md` como entrada; referências para arquitetura, estilo, A11Y, governança editorial e especificações |
| Contratos | Requisitos, invariantes, schemas, exceções e decisões | `docs/specs/`, `specs/`, ADRs e regras vigentes |
| Dados | Fonte dos nós, temas, trilhas e relacionamentos | `specs/ecosystem.nav.yaml` e demais fontes autoritativas de seus domínios |
| Operacional | Receitas curtas e adaptações de ferramentas | Skills, hooks e configurações específicas |
| Verificação | Geradores, checks, testes, relatórios e CI/CD | `scripts/`, `tests/`, workflows |
| Memória | Contexto de manutenção, descobertas, decisões e links | `knowledge/` |

Não confundir memória com fonte normativa. Conflitos entre documentos, decisões e implementação devem ser identificados e resolvidos explicitamente; não eleger automaticamente um arquivo antigo ou o código atual como autoridade para todas as decisões.

### 4.2 Requisitos de governança (RF-GOV)

| ID | Requisito |
| --- | --- |
| GOV-01 | Reconciliar AGENTS.md, ECOSYSTEM.md, YAML, guias de estilo, A11Y, especificações e geradores com as decisões aprovadas. Criar inventário de fontes normativas, caminhos existentes e responsabilidades. |
| GOV-02 | Reescrever as skills new-page, ship-page, mauricio-site-patterns e revisar build-eai-section. Eliminar recomendações de editar artefatos gerados, push direto como procedimento padrão e referências inexistentes. |
| GOV-03 | Resolver exceções visuais por família de páginas/tokens; escolher exemplos existentes que atendam às regras atuais. Preservar diferenças intencionais e consultar decisões/exceções de acessibilidade. |
| GOV-04 | Substituir contexto de outro projeto em .antigravity/rules.md por referência curta ao protocolo deste site. Configurações em cada ferramenta não devem duplicar regras centrais. |
| GOV-05 | Consolidar knowledge/ com índice, data da última revisão, links a evidências e decisões. Identificar material obsoleto (incluindo .ai/state e ADRs duplicados), arquivá-lo de forma não destrutiva e ajustar referências. |
| GOV-06 | Identificar ferramentas locais (okf, codegraph, rtk, Graphicle quando aplicável) como capacidades opcionais, com fallback por comandos do repositório. Não exigir instalação não documentada. |
| GOV-07 | Reorganizar índice das especificações: separar conteúdo LifeOS do site e atualizar todos os links afetados. Não movimentar ou excluir arquivos antes de confirmar dependências. |
| GOV-08 | Incluir em cada PR a especificação/decisão relevante, alterações realizadas, verificações executadas, pendências e classificação de risco. O fluxo normal é branch de trabalho e PR, sem depender de uma ferramenta específica. |
| GOV-09 | Mudanças no grafo seguem contrato e política de versionamento do YAML validados na auditoria. Mudanças de taxonomia, terminologia, topologia ou novo padrão visual requerem aprovação do autor; não confundir publicação de novo nó já autorizado com redefinição do modelo. |

### 4.3 Hooks e artefatos derivados (RF-AUT)

- **AUT-01 — Detecção de impacto:** considerar alterações rastreadas, staged, não rastreadas, exclusões, renomeações e o diff relevante da branch/PR, mesmo após commit. Considerar `src/`, `public/`, `content/`, `specs/`, `docs/specs/`, `scripts/`, `tests/`, workflows e configurações pertinentes. Não rodar suíte pesada em turno puramente documental; classificar pela natureza da mudança. Tratar falha do Git como erro explícito, não como ausência de alterações.
- **AUT-02 — Diagnóstico:** capturar resumo e causa acionável das verificações; emitir a informação necessária no canal aceito pela ferramenta, sem imprimir segredos. Evitar ciclos infinitos do hook Stop.
- **AUT-03 — Perfis de validação:** disponibilizar validação local leve por impacto e validação completa. Em ambiente sem Argos, declarar i18n como pendente e encaminhar ao fluxo próprio; não simular sucesso. Os checks no hook são auxílio ao agente, não bloqueadores de publicação ordinária. A consistência final continua monitorada.
- **AUT-04 — Artefatos protegidos:** inventariar os arquivos 100% gerados e trechos entre marcadores. Proteger contra edição manual por ferramentas conhecidas; permitir a execução dos geradores autorizados. Nos arquivos parciais, preservar edição autoral e verificar apenas blocos derivados. Incluir, conforme propriedade confirmada: espelhos em inglês, catálogo e vídeos gerados, `llms.txt` e blocos relacionados, índices de busca, RSS e outros derivados. Não bloquear integralmente arquivo que contenha partes manuais.
- **AUT-05 — Verificação independente:** a governança de gerados depende de checks determinísticos no CI, não da existência de hooks locais. Edições via shell, outros agentes ou APIs também devem aparecer no relatório. Alterar arquivos de segurança ou geração para burlar controles é mudança de risco elevado.
- **AUT-06 — Permissões:** corrigir a regra de correspondência de comandos na ferramenta, preferencialmente com autorização de comandos conhecidos e necessários, não concedendo execução irrestrita de qualquer script. Confirmar permissões por testes positivos e negativos.
- **AUT-07 — Relatório de acessibilidade:** tornar o resultado reproduzível entre clones; utilizar histórico suficiente ou outra comparação confiável de conteúdo. Se ignorar commits de espelho gerado na checagem de atualidade, fazê-lo somente para esse critério e sem retirar a validação de acessibilidade em inglês. Distinguir “não executado” de “aprovado”.

### 4.4 Comandos agregados e redução de trabalho manual

| Comando proposto | Contrato |
| --- | --- |
| `npm run gen` | Executa os geradores existentes na ordem de dependências apurada; falha com diagnóstico de etapa; é idempotente; não traduz por LLM; não modifica fontes autorais não previstas. |
| `npm run gen:check` | Verifica divergência de derivados sem alterar arquivos; pode reutilizar as etapas existentes do gate. Nome proposto, não confirmado como atual. |
| `npm run nova-pagina -- <slug>` | Cria, a partir de modelo vigente e especificação aprovada, HTML com marcadores, metadados, nó YAML e teste adequado. Valida entradas, não sobrescreve conteúdo existente e informa passos restantes (inclusive tradução). |
| `npm run gate` | Preserva regressão completa existente e suas camadas. |
| Verificação leve por impacto | Reutiliza flags atuais quando válidas; documenta limites de execução e dependências. |

Construir a ordenação dos geradores após mapear entradas/saídas e dependências dos scripts reais, incluindo geração de catálogo, cabeçalho, natureza, continuação, home, vídeos, busca, LLMS, RSS, imagens e outros encontrados. Não assumir que todos são independentes ou que a ordem atual de checks é a melhor ordem de escrita. O sincronismo bilíngue deve ser posicionado conforme o grafo de geração.

Testes que codificam quantidades de cartões ou versões devem derivar essas expectativas da fonte de verdade, sem deixar de testar invariantes independentes: correspondência de nós e URLs, individualidade de slugs, integridade de relações e detecção de omissões/duplicações. Não reduzir cobertura simplesmente para tornar o gate verde.

### 4.5 Fluxo de criação ou edição de conteúdo

1. Ler AGENTS.md, contrato do domínio e especificação relevante; levantar impacto e lacunas.
2. Confirmar escopo e decisão editorial. Para página nova, criar especificação em `docs/specs/pages/<slug>/` ou caminho reconciliado; registrar slug, propósito, natureza, temas, metadados, referências e critérios.
3. Criar/editar somente fontes autorizadas e atualizar o YAML conforme o contrato.
4. Executar geração e validações locais possíveis. Quando a tradução depender de ambiente específico, registrar pendência, validar glossário e acionar o mecanismo de sincronização vigente.
5. Abrir PR com resumo, evidências, classificação e resultados disponíveis. O marcador `[i18n-sync]` continua enquanto fizer parte do fluxo real.
6. Autor decide o merge conforme risco. Falhas de qualidade não impeditivas são declaradas, não ocultadas; alterações sensíveis exigem avaliação explícita.
7. Após merge, deploy rápido e Quality Gate independente; observar publicação e resultados posteriores. Corrigir pelo PR seguinte ou reverter segundo o incidente.

## 5. Deploy produtivo: velocidade com segurança e reversibilidade

### 5.1 Situação e objetivo

O deploy atual em `.github/workflows/deploy.yml` executa build, utiliza OIDC para acesso AWS, sincroniza `dist/` com S3 mediante `--delete` (excluindo `static/*`), corrige tipos de conteúdo, testa/publica a CloudFront Function de roteamento, invalida cache e aciona avisos de indexação. O Quality Gate separado dispara em PR, push na main, schedule e execução manual, com perfis fast e full.

**Manter o desacoplamento entre deploy e gate amplo.** Não condicionar o deploy a todos os shards de Playwright, varreduras de acessibilidade, checks de geração, atualização de tradução ou validação editorial. Um build executável e a capacidade de publicar e recuperar com segurança são pré-condições, não uma certificação da qualidade do conteúdo.

### 5.2 Classificação de risco e política de autorização

| Classe | Exemplos | Tratamento |
| --- | --- | --- |
| R1 — Mudança editorial/funcional reversível | HTML, CSS, JS, artigo, vídeo, ajustes de navegação/SEO, geradores de conteúdo dentro do escopo conhecido | Fluxo comum via PR; deploy automático após merge e pré-condições mínimas. Regressões podem ser corrigidas posteriormente. |
| R2 — Mudança operacional recuperável | CloudFront Function, roteamento, scripts de deploy, alteração no conjunto de objetos apagados pelo sync, dependências e workflows | Revisar impacto e recuperação; validar localmente o escopo atingido e executar testes mínimos do caminho operacional afetado. Se houver risco de segurança ou irreversibilidade, promover para R3. |
| R3 — Segurança, potencial perda irreversível ou infraestrutura sensível | IAM, trust policy OIDC, credenciais, políticas de bucket, acesso público, WAF, DNS, certificados, distribuições, eliminação de versões/backups, exclusão de recursos, ampliação de permissões e volume destrutivo não previsto | Separar do deploy ordinário; exigir plano/diff, evidências, avaliação de impacto, mecanismo de recuperação quando possível e autorização explícita antes da ação. Se recuperação não for possível, decisão consciente do autor em procedimento excepcional. |

A classificação considera o efeito real, não apenas o diretório ou extensão. Conteúdo que introduza credenciais, executáveis maliciosos, vazamento de informação ou publicação de dados sensíveis é R3 mesmo se estiver em HTML/Markdown/JS. Uma CloudFront Function capaz de comprometer segurança também é R3. Em caso de dúvida material, não executar a mutação privilegiada até esclarecimento.

### 5.3 Fluxo-alvo

```mermaid
flowchart TD
    A[Branch e PR] --> B[Classificar risco]
    B --> C{Mudança sensível?}
    C -->|Sim| D[Revisão, plano e autorização específica]
    C -->|Não| E[Merge autorizado na main]
    D -->|Autorizada para fluxo comum| E
    D -->|Infraestrutura ou ação destrutiva| X[Procedimento separado]
    E --> F[Build e guardrails mínimos]
    E --> G[Quality Gate completo assíncrono]
    F --> H{Segurança e recuperação verificadas?}
    H -->|Não| I[Não publicar e informar causa]
    H -->|Sim| J[Publicar e identificar release]
    J --> K[Smoke e confirmação operacional]
    G --> L[Relatório por SHA]
    K --> M{Incidente relevante?}
    L --> M
    M -->|Sim| N[Corrigir, reverter ou conter conforme risco]
    M -->|Não| O[Entrega concluída]
```

O caminho do Quality Gate não é dependência do job de deploy; uma falha no gate não cancela a publicação comum nem aciona rollback automático indiscriminado.

### 5.4 Requisitos de entrega e segurança (RF-DEP)

| ID | Requisito |
| --- | --- |
| DEP-01 | Publicar o mais cedo possível após merge, usando checkout do SHA exato, instalação reprodutível (`npm ci`), build e identificação do artefato. Registrar tempo desde merge até publicação. |
| DEP-02 | Antes de conceder acesso privilegiado, verificar que a origem e o SHA são autorizados e que o workflow não está introduzindo mudanças sensíveis sem aprovação. Executar checagens mínimas de exposição de segredos e dependências segundo risco; nunca logar segredos. |
| DEP-03 | Manter OIDC com credenciais temporárias, confiança restrita ao repositório e contexto autorizado, permissões mínimas do workflow e role, proteção do ambiente produtivo e revisão do que ações de terceiros podem executar. Verificar as configurações reais, sem presumir sua existência. |
| DEP-04 | Separar capacidade de publicar objetos do poder de alterar/excluir a infraestrutura ou purgar versões recuperáveis. Mudanças de IAM, DNS, WAF, buckets, distribuição etc. fora do deploy habitual exigem procedimento separado e aprovação. Não conceder permissões extras à role para contornar falhas. |
| DEP-05 | Definir guardrail para sync com exclusão de objetos: identificar origem/destino e prefixos permitidos, manter exclusões de ativos manuais (incluindo static/*), revisar plano de deleção anômala e impedir publicação se houver risco de perda sem recuperação. Excluir conteúdo conhecido e recuperável não deve exigir aprovação manual sempre. |
| DEP-06 | Garantir uma estratégia de retorno a release anterior: artefato íntegro, manifesto de objetos e metadados relevantes, versão/configuração anterior da função de borda e mecanismo testado de restauração/invalidação. Confirmar proteção e retenção dos ativos fora do build. |
| DEP-07 | Serializar mutações produtivas, sem cancelar um sync em andamento de forma que deixe estado parcial; antes de publicar, conferir que execução obsoleta não pode sobrescrever release mais nova. Registrar SHA corrente e aplicar coordenação consistente também ao rollback. |
| DEP-08 | Manter validação rápida de integridade operacional do artefato (estrutura/prefixos esperados e presença de entradas essenciais). Preservar teste unitário de roteamento e teste da CloudFront Function antes de promovê-la, quando afetada. Não ampliar essa etapa para a regressão ampla de UI. |
| DEP-09 | Quality Gate continua rodando no PR, no push e nas execuções periódicas conforme configuração válida. O gate completo pode iniciar em paralelo e finalizar depois do deploy. Identificar falhas, cancelamentos e etapas não executadas (sem mascarar resultados). |
| DEP-10 | Associar cada publicação e relatório ao SHA/artefato efetivamente publicado. Se houver transformação no build, registrar essa transformação ou testar os mesmos derivados. Não confundir resultado de commit posterior com resultado da release observada. |
| DEP-11 | Executar smoke pós-publicação rápido: disponibilidade de entradas principais, funcionamento do roteamento/manifestos quando afetados e confirmação operacional da função/caches. Falhas comuns geram alerta; falhas de disponibilidade grave ou segurança exigem contenção ou retorno priorizado. |
| DEP-12 | Notificar o autor das falhas pós-publicação em canal acordado, com SHA, URL/run do relatório, etapa e causa, impacto e indicação do caminho de correção. Alertas de qualidade são assíncronos; não encerrar falso positivo como aprovado. |
| DEP-13 | Não permitir que código de PR não autorizado obtenha credenciais de produção. Mudanças nos workflows, scripts privilegiados, regras de acesso ou guardrails devem ter revisão focalizada antes de uso. |
| DEP-14 | Não alterar regras de proteção da main de modo a transformar o Quality Gate completo em check obrigatório para o deploy/merge comum. Revisar proteção de mudanças sensíveis e preferir o fluxo por PR; configuração precisa depende das capacidades habilitadas no GitHub. |

### 5.5 Reversibilidade: verificação obrigatória antes de normalizar exclusões

O comando atual de sincronização apaga objetos que não estão em `dist/`, salvo exclusões configuradas. Confirmar, mediante inspeção autorizada do ambiente produtivo, quais ativos podem ser recuperados, de onde vêm e quem pode eliminar suas cópias.

Alternativas a analisar, sem presumir a AWS configurada:

- **Versionamento já habilitado e política de retenção adequada:** validar recuperação de sobrescritas e deleções e impedir que a role de deploy elimine versões anteriores. Versionamento não implica retenção infinita nem recuperação de versão permanentemente removida.
- **Artefatos/versionamento independente de release:** manter manifestos e artefatos de publicações anteriores em armazenamento protegido; comprovar retorno de conteúdo e metadados. Separar o backup dos ativos estáticos mantidos manualmente.
- **Proteção provisória:** na ausência de evidência de recuperação, não executar a parte destrutiva do sync. Manter publicação de alterações sabidamente reversíveis quando tecnicamente viável. Registrar objetos órfãos/risco residual e preparar remoção posterior controlada, sem ocultá-los.

Escolher estratégia após verificar versionamento, lifecycle, custos, quotas, IAM e recursos efetivos. Não ativar/desativar versionamento ou alterar política de retenção sem aprovação correspondente. Para a função de borda, manter a versão anterior do código/configuração e o procedimento de republicação. Para mudança de infraestrutura que não admita rollback confiável, aplicar R3.

### 5.6 Resposta a falhas

| Falha | Resposta |
| --- | --- |
| Build inválido, acesso anômalo, segredo exposto, mutação sem autorização ou perda potencial sem recuperação | Impedir publicação ou interromper antes da mutação sensível; comunicar imediatamente. |
| Teste funcional, regressão visual, i18n, SEO, busca ou acessibilidade | Registrar, esclarecer impacto e corrigir em novo PR; não reverter automaticamente por toda falha de qualidade. |
| Falha no meio de sync/promoção ou indisponibilidade grave | Avaliar estado efetivo, recuperar release íntegra ou corrigir de forma controlada; verificar cache/roteamento. Não executar re-push cego. |
| Incidente de segurança após publicação | Priorizar contenção, revogação/rotação quando pertinente, retirada de conteúdo exposto, recuperação e apuração. Um rollback não desfaz exposição de segredo. |

A decisão de rollback é humana ou baseada em política explícita e restrita, nunca no simples fato de um teste posterior ficar vermelho. Exercitar restauração em ambiente isolado antes de depender dela em produção.

## 6. Arquitetura da informação

### 6.1 Diagnóstico de descoberta

Os números do levantamento ilustram a fragmentação do acervo:

| Tema | Páginas | Vídeos com artigo |
| --- | ---: | ---: |
| Engenharia agêntica | 16 | 42 |
| Ferramentas de IA | 4 | 20 |
| Especificação e desenvolvimento | 7 | 15 |
| Gestão e estratégia | 9 | 7 |
| Aprendizagem e mente | 4 | 11 |
| Dados e decisão | 2 | 11 |
| Cloud e confiabilidade | 3 | 10 |
| Tecnologia e cultura | 3 | 5 |
| Salesforce e vendas | 5 | 2 |
| Acessibilidade e design | 1 | 1 |

Fonte: avaliação de 24/12/2026 baseada no commit e52511b. São associações temáticas, não contagem exclusiva de conteúdos: um item com mais de um tema pode aparecer em várias linhas. Reconciliar a contagem de “Ferramentas de IA” (quatro páginas associadas, embora o catálogo apresentasse seção sem cartão) antes de usá-la como baseline de navegação.

No levantamento, o catálogo ocupava aproximadamente 20 telas mobile e 11 desktop; páginas estimadas entre 3 e 78 minutos de leitura, com 20 acima de 20 minutos; recentes da home não acompanhavam publicações; busca por “wcag” não tinha resultado adequado. Reproduzir essas medições com critérios explícitos antes das alterações.

### 6.2 Organização-alvo

```
Entradas existentes do menu (preservadas)
  Conteúdos /catalogo
    Busca do acervo
    Recentes
    Trilhas (percursos editoriais)
    Dez temas /temas/<tema>
      Comece por aqui (curadoria)
      Páginas e artigos
      Vídeos com artigo
      Vídeos sem artigo (quando pertinentes, agrupados)
    Projetos e lista completa
  Vídeos (entrada preservada, acesso por formato)
  Outras entradas (preservadas)
```

O **tema** é a unidade de descoberta. O **formato** (página, vídeo, vídeo com artigo) descreve a apresentação. A **natureza** (estudo, referência, experiência, proposta, experimento ou valores efetivos do schema) descreve a intenção editorial. A **trilha** ordena conteúdos para um objetivo de aprendizagem. Não criar categorias adicionais que reproduzam os pilares como vocabulário público.

O menu atual, a área de Vídeos, as URLs, as narrativas pessoais e as decisões de visibilidade dos projetos permanecem. A existência de pilares internos no YAML não implica que devam voltar ao menu; qualquer migração do esquema deverá ser especificada e autorizada.

## 7. Requisitos de navegação e UX (RF-NAV)

| ID | Requisito |
| --- | --- |
| NAV-01 | Transformar /catalogo em índice compacto, com busca visível, recentes, trilhas, dez temas com descrições/contagens coerentes e projetos/lista completa conforme conteúdo atual. Meta provisória: até cinco telas no viewport mobile de referência definido para teste. |
| NAV-02 | Em /temas/<tema>, reunir páginas e vídeos associados, distinguindo formatos com rótulos acessíveis. Cada tema tem um ponto inicial editorial claro; lista completa acessível sem depender exclusivamente de JS. |
| NAV-03 | Mostrar tempo estimado de leitura e data de publicação quando identificável em cartões de páginas/artigos; em vídeos, distinguir duração do vídeo do tempo de leitura (quando houver artigo). Ordenar recentes por data válida com desempate estável. |
| NAV-04 | Gerar “Recentes” da home e do catálogo a partir de metadados autoritativos. Não manter duas listas manuais. Distinguir data de publicação e atualização; não inventar data a partir do filesystem. |
| NAV-05 | Inserir breadcrumb contextual nas páginas autorais: Conteúdos › Tema › página quando aplicável. Para múltiplos temas, adotar tema principal explícito no contrato, com demais temas acessíveis. Não misturar navegação de trajetória pessoal com classificação editorial sem regra aprovada. |
| NAV-06 | Gerar blocos de continuação ao final do conteúdo; priorizar relevância, tema comum, intenção e curadoria. Em empates reais, favorecer diversidade de destinos e recentes com relevância equivalente. Sem indicação de si mesmo, duplicações ou links inválidos. |
| NAV-07 | Incluir alternância PT/EN no cabeçalho comum quando houver equivalente, apontando para a mesma unidade editorial no idioma escolhido. Preservar a língua por navegação quando aplicável, sem link quebrado. |
| NAV-08 | Reposicionar controle de cookies de modo que não cubra conteúdo, foco ou controles em mobile/desktop. Preservar consentimento, preferências e possibilidade de revisão. |
| NAV-09 | Preservar componentes e tokens das famílias de página, responsividade, foco, contraste, reduced motion, leitura teclado/leitor de tela e conteúdo sem JS. Adaptação de templates deve ser gradual, com dívida e exceções explícitas. |
| NAV-10 | Evitar duplicação de um mesmo vídeo com artigo como dois itens idênticos. Exibir unidade editorial e suas modalidades; páginas independentes preservam sua identidade. URLs e canônicos não devem mudar sem necessidade. |

### 7.1 Composição mobile de referência

```text
/catalogo
┌────────────────────────────┐
│ Conteúdos                  │
│ [ Buscar no acervo      ]  │
│ Recentes                   │
│  Rattle · Artigo · ~29 min │
│ Trilhas                    │
│  Agentes em produção       │
│ Temas (10)                 │
│  Engenharia agêntica    ›  │
│  16 páginas · 42 vídeos    │
│  ...                       │
│ Projetos / Lista completa  │
└────────────────────────────┘

/temas/engenharia-agentica
┌────────────────────────────┐
│ Conteúdos › Eng. agêntica   │
│ Comece por aqui            │
│ Páginas e artigos          │
│ Vídeos com artigo          │
│ Vídeos sem artigo          │
│ Conteúdos relacionados     │
└────────────────────────────┘
```

Referência de hierarquia, não layout final nem obrigação de reproduzir exatamente os números.

### 7.2 Trilhas iniciais propostas

| Percurso | Slugs em ordem sugerida | Estimativa original |
| --- | --- | --- |
| Colocar agentes em produção | engenharia-agentes-ia → develop-engineering → case-agents → a-quem-a-empresa-delega | ~2h10 |
| Entregar Salesforce com governança | salesforce-agentic-quickstart → devops-salesforce → salesforce-agentic-dev → proposta-engenharia-reversa | ~55 min |
| Operar e sustentar | sustentacao → service-operations-2-0 → proposta-observabilidade-mobile | ~15 min |
| Aprender com IA | aprendizagem-autorregulada → curiosidade-e-investigacao → frustracao-diante-da-ia | ~1h10 |

Verificar slugs/vínculos e coerência da progressão, aprovar curadoria com o autor e recalcular estimativas. Uma trilha pode cruzar temas, sem reclassificar as páginas. A página temática tem um início escolhido pelo autor; o início de uma trilha pode ser a mesma página. A trilha não duplica a taxonomia; não é obrigatório criar página exclusiva para cada trilha.

## 8. Contrato editorial e geração de metadados

O YAML existente é a fonte de verdade da topologia de navegação. Outras fontes podem permanecer autoritativas por domínio (por exemplo, metadados de vídeo, datas validadas e textos autorais); mapear precedência e evitar duplicação. Evoluir schema de forma compatível, preservando os campos existentes sempre que possível.

### 8.1 Campos funcionais necessários

| Campo lógico | Papel |
| --- | --- |
| Identificador e URL | Identidade estável do item; validar unicidade e existência. |
| Título e resumo | Rótulo e contexto; respeitar o título autoral e a política editorial. |
| Formato e natureza | Diferenciar tipo de apresentação e intenção editorial; mapear para os campos do schema vigente. |
| Temas e tema principal | Associações válidas; principal orienta breadcrumb e desempates; não forçar classificação de itens não editoriais. |
| Publicado em / atualizado em | Datas de significado explícito, com proveniência; omitir/indicar desconhecido quando ausentes. |
| Tempo de leitura / duração | Campos calculados ou provenientes de fonte verificável; não misturar modalidades. |
| Disponibilidade PT/EN | Derivar da existência e estado do equivalente. |
| Início de tema, trilhas e sequência | Curadoria referenciada por IDs; estrutura nominal a definir após verificar schema e geradores. |

A sugestão original de um bloco `trilhas` e de `inicio: true` é um ponto de partida, não contrato final. Para temas múltiplos, uma referência de início por tema é mais precisa que um booleano global. Registrar a decisão e migrar sem duplicar relações. Validar referências, ordem, ausência de duplicação e invariantes.

### 8.2 Estimativa de leitura

Usar inicialmente aproximadamente 200 palavras por minuto para texto em português, arredondando de forma estável e exibindo “leitura estimada”. Contar apenas conteúdo editorial principal, excluindo cabeçalhos comuns, menu, rodapé, controles repetidos e código/elementos interativos quando não representarem leitura textual. Para código, mídia ou interação extensa, documentar limitações da estimativa. Medir vídeo pela duração real disponível, não pela contagem de palavras. Não inventar estimativas se não existir conteúdo suficiente. Trilhas agregam o tempo estimado de suas unidades, deixando claro se vídeo está incluído.

## 9. Busca e recuperação de conhecimento (RF-BUS)

- **BUS-01:** evoluir índices PT/EN já existentes com títulos de seções, termos relevantes de glossário e demais metadados editoriais úteis. Não indexar conteúdo privado ou instruções internas dos agentes.
- **BUS-02:** normalizar acentos, maiúsculas/minúsculas e variações básicas verificadas; correspondência de título/termo explícito e relevância semântica simples devem ser avaliadas contra consultas reais. Evitar prometer busca semântica por embeddings nesta etapa.
- **BUS-03:** exibir páginas e vídeos em grupos claros. Em consultas genéricas, páginas/artigos antes de vídeos, conforme recomendação original; em consultas explicitamente sobre vídeo ou correspondência claramente superior, preservar relevância. Não ocultar resultados válidos.
- **BUS-04:** quando houver limite por grupo, mostrar total e ação “ver todos”, com expansão/paginação acessível. Preservar consulta e navegação entre resultados.
- **BUS-05:** busca vazia, sem resultado e falha de carregamento devem oferecer orientação e acesso a temas/lista completa.
- **BUS-06:** dimensionar índice e resposta para navegação mobile, manter geração determinística e não introduzir dependência remota sem necessidade.
- **BUS-07:** criar testes de relevância com consultas “wcag”, “prompt”, “agentes”, nomes autorais/temáticos e equivalentes em inglês. Esperados devem vir do corpus verificado, sem afirmar que todos os conteúdos relacionados precisam ranquear igualmente.
- **BUS-08:** preservar descoberta por páginas temáticas e links HTML para pessoas e rastreadores sem JavaScript, ainda que busca interativa dependa de JavaScript.

## 10. Continuidade para humanos e agentes (RF-KNOW)

A reorganização não pode produzir representações divergentes do mesmo acervo.

1. Mapear as fontes e os geradores responsáveis por HTML, Markdown público, espelhos em inglês, sitemap, RSS, `llms.txt` e manifestos relacionados, dados estruturados e índices de busca.
2. Derivar navegação, contagens, links, datas e relações das fontes autoritativas; verificar equivalência estrutural entre representações, sem exigir tradução literal ou identidade de forma.
3. Validar URLs canônicas, alternância de idioma, hreflang quando aplicável, links internos, códigos de status, tipos de conteúdo e ausência de referências quebradas.
4. Preservar o mecanismo atual de geração e negociação/roteamento de Markdown, evitando que ajustes de UI prejudiquem clientes agênticos. Proteger manifestos de descoberta e não publicar informações internas/segredos.
5. Manter feeds e sitemap atualizados a partir de fontes consistentes. Falhas de geração ou indexação entram no monitoramento assíncrono, exceto quando comprometerem segurança ou a integridade mínima da release.
6. Garantir que `knowledge/` se destine à memória de engenharia no repositório, não à publicação automática no site. Definir explicitamente o que é conteúdo público.

Não confundir “prontidão agêntica” com publicação indiscriminada de todo o repositório ou com dependência de um LLM para navegação, atualização de metadados ou build.

## 11. Estratégia de validação e critérios de aceite

### 11.1 Matriz de validação por camada

| Camada | Antes do merge / local | Antes do deploy após merge | Pós-deploy / assíncrona |
| --- | --- | --- | --- |
| Spec, fonte única e gerados | Check por impacto, relatório no PR | Não espera regressão ampla | Check completo e diagnóstico |
| Build e artefato | Build quando possível | Obrigatório, guardrails mínimos | Verificação de release |
| Segurança e autorização | Classificar e revisar mudanças | Obrigatório no caminho privilegiado | Observação, investigação, contenção |
| Reversibilidade e exclusões | Revisar plano quando afetado | Obrigatório para mutações com risco | Exercícios e registro de rollback |
| Funcional, SEO, i18n, a11y, performance | Fast/impacto, resultados visíveis | Não bloqueia deploy comum (salvo risco de segurança/irreversibilidade) | Gate completo, alertas, correções |
| Navegação e busca | Testes de aceitação de PR | Não bloqueia deploy comum | Smoke, regressão, feedback |

### 11.2 Cenários de aceite rastreáveis

| ID | Cenário de aceite verificável |
| --- | --- |
| CA-01 (GOV) | Em clone limpo e em ambiente sem ferramentas opcionais, um agente encontra regras vigentes, localiza o contrato do YAML e cria página piloto sem editar gerados à mão. Referências a caminhos removidos e regras contraditórias são eliminadas ou marcadas históricas. |
| CA-02 (AUT) | Novo arquivo não rastreado, arquivo já commitado na branch, edição em public/content, script ou teste são detectados e classificados. Hook retorna causa legível quando falha; não bloqueia por dependência indisponível sem explicação. |
| CA-03 (AUT) | Teste do guard cobre arquivos integralmente/ parcialmente gerados, edição autoral permitida e edição indevida detectada; `gen` executado duas vezes produz resultado estável. |
| CA-04 (AUT) | A validação do relatório de acessibilidade produz o mesmo resultado lógico em histórico adequado, incluindo cenário de commit i18n posterior; ausência de dados informa “não verificado”. |
| CA-05 (DEP) | Com build e guardrails mínimos verdes, simular falha/atraso do Quality Gate completo e comprovar que o deploy comum não espera sua conclusão. A falha posterior fica registrada e notificável. |
| CA-06 (DEP) | Simular diff de IAM/destruição de infraestrutura, segredo conhecido de teste e deleção fora do escopo; mutação não ocorre sem tratamento pertinente. Testar casos em ambiente isolado, sem inserir segredos reais. |
| CA-07 (DEP) | Recuperar release piloto e seus objetos/metadados, incluindo objeto removido, em ambiente isolado; recuperar função de borda anterior quando aplicável. Demonstrar que a role comum não elimina a proteção de recuperação. |
| CA-08 (DEP) | Dois merges próximos, um run atrasado e um rollback autorizado não deixam release antiga sobrescrever a mais nova por acidente. Estado parcial é detectável; SHA e timings são rastreáveis. |
| CA-09 (NAV) | Os dez temas estão visíveis no catálogo; escolher um tema revela páginas e vídeos relevantes. Contagens reconciliam com índices, sem contar indevidamente um vídeo/artigo duplicado. Todas as entradas antigas do menu continuam funcionais. |
| CA-10 (NAV) | Catálogo mobile atinge objetivo provisório de compactação no viewport acordado (proposta: 390 × 844 CSS px); múltiplas larguras, zoom e teclado não introduzem clipping ou scroll horizontal. Lista completa permanece acessível. |
| CA-11 (NAV) | Novas publicações aparecem automaticamente em recentes, cartões e tema; datas e tempos válidos são exibidos sem invenção. Trilhas têm referências existentes, ordem e tempos derivados. |
| CA-12 (BUS) | Consultas de WCAG, prompt e agentes recuperam itens pertinentes do corpus revisado; “ver todos” permite alcançar a totalidade anunciada; ordem é determinística, acessível e explicável. |
| CA-13 (NAV/KNOW) | Breadcrumb, PT/EN e continuação aparecem quando pertinentes, sem duplicação, links quebrados ou mudanças de URL canônica. Cookies não sobrepõem texto nem capturam foco indevidamente. |
| CA-14 (KNOW) | HTML/MD, RSS, sitemap, dados estruturados e índices representam corretamente as alterações; caminhos em PT/EN, tipos de conteúdo e navegação sem JS permanecem funcionais. |
| CA-15 (QUAL) | Suíte existente de Playwright e acessibilidade (inclusive Firefox/WebKit, catraca e casos sem JS) é preservada. Dívida é registrada; uma falha posterior abre ação de correção, não bloqueia por padrão o próximo deploy. |

### 11.3 Medição antes/depois

| Indicador | Método | Direção/meta |
| --- | --- | --- |
| Lead time de publicação | Merge registrado → conteúdo acessível após publicação/invalidação | Minimizar; medir baseline e p50/p95. Não fixar SLA arbitrário sem dados. |
| Tempo de verificações prévias | Wall clock do caminho crítico, separado do gate completo | Reduzir trabalho não essencial; nenhuma espera pelo gate full. |
| Incidentes de perda irreversível / mutação sensível sem aprovação | Registro de deploy e incidentes | Zero. |
| Recuperabilidade | Exercício controlado com artefato/objeto/função | Evidência de recuperação antes de deleções regulares. |
| Custo de nova página | Passos manuais, duração, número de rodadas de geração/tradução | Reduzir; comparar página piloto com histórico. |
| Extensão do catálogo | Altura do documento / altura útil do viewport padrão | Até cinco telas como hipótese de UX; ajustar após teste. |
| Descoberta | Sucesso, tempo, cliques e desistência por tarefa | Melhoria frente ao baseline. |
| Integridade e regressões | Links quebrados, divergência entre fontes/derivados, falhas do gate | Reduzir e registrar correções; zero novos links quebrados no aceite final. |

Antes do PR que altera a interface e após a última alteração de navegação, conduzir teste qualitativo com 3–5 pessoas (amostra exploratória, sem pretensão estatística). Tarefas: “ache um texto sobre WCAG”, “ache algo sobre agentes para ler em 10 minutos”, “o que foi publicado de mais novo?”, “ache vídeos e textos sobre o mesmo tema” e “troque de idioma mantendo o conteúdo”. Registrar navegador, viewport, sucesso, tempo, observações e atrito. GA4/Search Console, se já disponíveis e autorizados, complementam o diagnóstico; não presumir acesso nem instalar rastreamento novo.

## 12. Plano incremental de execução

Cada PR deve ter especificação/objetivo delimitado, diff revisável, critérios de aceite proporcionais, plano de retorno e atualização das fontes normativas relevantes. Usar nomes e caminhos atuais após conferência. Não implementar todos os lotes em uma alteração monolítica.

| PR | Entrega | Dependências / aceite |
| --- | --- | --- |
| 1 — Segurança e guardrails | Inventário do deploy e permissões; garantir recuperação antes de exclusões; serialização e rastreabilidade; npm ci; testes operacionais mínimos; gate assíncrono; correção de a11y-static, hook e guard de gerados | CA-02, CA-04, CA-05 a CA-08. Se alterações de infraestrutura forem necessárias, separar PR/procedimento R3; não misturar com correções de scripts. |
| 2 — Governança agêntica | Reconciliação documental, skills, contexto de ferramentas, índice de specs e memória única | CA-01. Mapear conflitos com fontes vigentes, não copiar documentação antiga. |
| 3 — Automação | Comando único de geração, scaffold, verificações e testes parametrizados | CA-03; executar piloto sem publicar dados fictícios em produção. |
| 4 — Metadados e cartões | Datas, leitura/duração, recentes gerados, ordenação, continuação com desempate | CA-11; preservar UI e URLs. Medir baseline de UX antes da alteração. |
| 5 — Temas e trilhas | Catálogo compacto, páginas temáticas com acervo integrado, curadoria e lista completa | CA-09, CA-10; depende de contrato editorial e curadoria. |
| 6 — Busca | Indexar títulos de seção e glossário, agrupamento/ordem, acesso a todos os resultados e casos de teste | CA-12; preservar versões PT/EN. |
| 7 — Navegação transversal | Breadcrumb, PT/EN, cookies, verificações de consistência humana/agêntica e avaliação final | CA-13 a CA-15; repetir tarefas de UX e comparar indicadores. |

O PR 1 tem prioridade pelo risco e não transforma a suite completa em barreira à publicação. Se a auditoria de recuperação confirmar que as proteções já existem, documentar a evidência em vez de redesenhar infraestrutura. Caso se prefira separar PR 1 em dois (segurança do deploy e hooks), manter escopos independentes e a ordem de risco.

## 13. Definição de pronto e encerramento

A iniciativa estará concluída quando:

- O protocolo agêntico refletir o site real, for independente de ferramenta e tiver receitas reproduzíveis.
- A publicação comum permanecer rápida, rastreável e independente do gate amplo, com guardrails operacionais e de segurança comprovados.
- Deleções relevantes estiverem limitadas ao escopo permitido e houver evidência de recuperação; alterações sensíveis seguirem autorização separada.
- Geradores e scaffold reduzirem intervenção manual sem enfraquecer verificações.
- O catálogo for compacto e os temas reunirem páginas e vídeos; trilhas, recentes, leitura/duração e navegação contextual estiverem funcionando.
- A busca recuperar conteúdo relevante e disponibilizar todos os resultados.
- A navegação preservada em PT/EN, a acessibilidade e a descoberta agêntica forem verificadas; pendências residuais tiverem evidência, impacto e responsabilidade.
- Os sete lotes estiverem avaliados pelos cenários de aceite e pelas tarefas de UX, com decisões documentadas.

**Protocolo para o agente executor:** antes de cada lote, ler esta especificação e os arquivos vigentes; conferir fatos no código e no ambiente autorizado; apresentar o impacto, as divergências e o plano de mudança; não inventar configuração de produção nem assumir permissões. Ao concluir, apresentar diff, critérios atendidos/não executados, evidências, riscos residuais e próximos passos. Não aprovar o próprio acesso privilegiado nem executar ação R3 sem autorização explícita.

## 14. Pontos ainda não verificados

- Regras atuais de proteção de branch, histórico completo de Actions, permissões reais de OIDC/IAM e configurações reais do ambiente AWS (versionamento, lifecycle, recuperação, WAF, DNS e demais componentes).
- Suíte Playwright integral, auditoria renderizada da interface, utilização real de páginas pelos visitantes e resultados quantitativos de UX.
- Composição do corpus, contagens exatas, datas de todos os itens e cobertura dos geradores na revisão mais recente.
- Disponibilidade de tradução e ferramentas em cada ambiente de agente.
- Retenção dos artefatos/objetos e mecanismo de rollback efetivamente configurados; prazos e custos de retenção são decisões a levantar, não fatos.
- Nomes, ordem e ponto inicial das trilhas; viewport alvo e objetivos finos de publicação são hipóteses operacionais/editoriais a validar.

## 15. Fontes e referências

### Avaliação e decisões

- **Avaliação do site: fluxo agêntico e navegação**, Maurício Yokoyama Issei, 24/12/2026 (documento original fornecido).
- Decisão do autor nesta revisão: publicação rápida, tolerância a regressões detectadas posteriormente, rigor para perdas irreversíveis e segurança, concordância com as demais propostas.
- Repositório e baseline: [issei/mauricio-site — e52511b](https://github.com/issei/mauricio-site/tree/e52511b).
- [Workflow de deploy](https://github.com/issei/mauricio-site/blob/e52511b/.github/workflows/deploy.yml) e [Quality Gate](https://github.com/issei/mauricio-site/blob/e52511b/.github/workflows/quality-gate.yml).
- [AGENTS.md](https://github.com/issei/mauricio-site/blob/e52511b/AGENTS.md), [ECOSYSTEM.md](https://github.com/issei/mauricio-site/blob/e52511b/ECOSYSTEM.md), [YAML de navegação](https://github.com/issei/mauricio-site/blob/e52511b/specs/ecosystem.nav.yaml), [package.json](https://github.com/issei/mauricio-site/blob/e52511b/package.json).
- [Stop Gate](https://github.com/issei/mauricio-site/blob/e52511b/scripts/stop-gate.mjs), [proteção de arquivos](https://github.com/issei/mauricio-site/blob/e52511b/scripts/guard-protected-files.mjs), [gerador de busca](https://github.com/issei/mauricio-site/blob/e52511b/scripts/gen-busca.mjs), [continuação](https://github.com/issei/mauricio-site/blob/e52511b/scripts/gen-continuacao.mjs).
- [new-page](https://github.com/issei/mauricio-site/blob/e52511b/.claude/skills/new-page/SKILL.md), [ship-page](https://github.com/issei/mauricio-site/blob/e52511b/.claude/skills/ship-page/SKILL.md), [mauricio-site-patterns](https://github.com/issei/mauricio-site/blob/e52511b/.claude/skills/mauricio-site-patterns/SKILL.md).

### Referências técnicas oficiais consultadas

- AWS — [Funcionamento do S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html) e [restauração de versões anteriores](https://docs.aws.amazon.com/AmazonS3/latest/userguide/RestoringPreviousVersions.html).
- GitHub — [Configuração de OIDC para AWS](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws).
- GitHub — [Controle de concorrência de workflows e jobs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency).

---

**Diretriz final:** maximizar a velocidade de entrega de alterações reversíveis e observáveis, proteger rigorosamente segurança e mudanças irreversíveis, e evoluir a experiência de descoberta do conhecimento sem reconstruir o site.
