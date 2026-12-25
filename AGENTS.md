# Protocolo do agente — mauricio.issei.com.br

Este arquivo é a entrada para qualquer agente que trabalha neste repositório.
O `CLAUDE.md` e o `.antigravity/rules.md` só apontam para cá.

O site é um **MPA** (várias páginas, sem SPA): Vite 6, Tailwind CSS v4 e JavaScript puro em módulos ES6.
Cada página autoral é um `.html` em `src/`. O conteúdo fica no HTML antes do build: nenhuma página busca o currículo em tempo de execução.

---

## 1. Quem manda em quê

Quando duas fontes discordam, vale a de cima. Se as duas são da mesma linha, **não escolha sozinho**: aponte o conflito no PR.

| Ordem | Fonte | Define |
| :-- | :-- | :-- |
| 1 | Pedido do Issei e decisões registradas (ADR, spec aceita) | O que fazer |
| 2 | Este arquivo | Limites, fluxo e aprovações |
| 3 | Contratos: [`specs/ecosystem.nav.yaml`](specs/ecosystem.nav.yaml), [`docs/a11y/A11Y.md`](docs/a11y/A11Y.md), [`docs/specs/STYLE_GUIDE.md`](docs/specs/STYLE_GUIDE.md), specs em [`docs/specs/`](docs/README.md) | Regras de cada domínio |
| 4 | Skills em `.claude/skills/` | O passo a passo |
| 5 | [`knowledge/`](knowledge/index.md) | Contexto e história. **Não é norma** |
| — | [`docs/arquivo/`](docs/arquivo/README.md) | Histórico. Não siga |

O índice de toda a documentação é [`docs/README.md`](docs/README.md).

## 2. Limites

1. **Trabalhe em branch e abra PR.** Não envie direto para a `main`: o merge na `main` publica o site. O merge é do Issei. **Única exceção:** lote de artigos de vídeo, com `node scripts/videos/lote.mjs merge <pr>` e as condições da [SDD da fase 2, §11](docs/specs/pages/videos-youtube/SDD-fase-2.md).
2. **Não edite arquivo gerado.** Mude a fonte e rode `npm run gen`. A lista está em [`docs/ARTEFATOS-GERADOS.md`](docs/ARTEFATOS-GERADOS.md).
3. **Não traduza com LLM.** O `/en/` sai do Argos (seção 5).
4. **Não pule, desligue nem afrouxe teste** para o gate ficar verde. A catraca de acessibilidade só desce.
5. **Não invente** número, data, fonte ou resultado. O que você não verificou fica escrito como não verificado.
6. **O repositório é público.** Nada de segredo, ID de conta AWS ou ARN.
7. **Peça autorização antes** de mudança de risco R3 (seção 6), de mudar pilares, temas ou glossário, e de criar um padrão visual novo.

## 3. Antes de começar

| Tarefa | Leia |
| :-- | :-- |
| Qualquer mudança | skill [`mauricio-site-patterns`](.claude/skills/mauricio-site-patterns/SKILL.md) |
| Página nova | skill [`new-page`](.claude/skills/new-page/SKILL.md) |
| Conferir e abrir o PR | skill [`ship-page`](.claude/skills/ship-page/SKILL.md) |
| Editar ativo público em português | skill [`sync-i18n`](.claude/skills/sync-i18n/SKILL.md) |
| Interpretar o gate | skill [`run-quality-gate`](.claude/skills/run-quality-gate/SKILL.md) |
| Página `engenharia-agentes-ia` | skill [`build-eai-section`](.claude/skills/build-eai-section/SKILL.md) |
| Artigo a partir de vídeo | skill [`video-artigo`](.claude/skills/video-artigo/SKILL.md) |
| Menu, catálogo, temas | [`ECOSYSTEM.md`](ECOSYSTEM.md) |
| Interface | [`docs/a11y/A11Y.md`](docs/a11y/A11Y.md) e só o guia do componente em `docs/a11y/references/`; [`A11Y-DECISIONS.md`](A11Y-DECISIONS.md); [`EXCEPTIONS.md`](EXCEPTIONS.md) |
| Deploy e AWS | [`docs/specs/CICD_OIDC.md`](docs/specs/CICD_OIDC.md) |

**Spec antes do código.** Página ou recurso novo tem spec em `docs/specs/` (modelo: [`PAGE_SPEC_TEMPLATE.md`](docs/specs/PAGE_SPEC_TEMPLATE.md)).
Se o requisito mudar, mude a spec primeiro, no mesmo PR.
Correção pequena não precisa de spec nova: cite no PR a regra que ela atende.

## 4. Famílias visuais

O padrão é o **Dark Tech** ([`STYLE_GUIDE.md`](docs/specs/STYLE_GUIDE.md)). Todas as páginas têm fundo escuro e usam a fonte Inter.
As exceções abaixo são decisões do Issei. **Não as "corrija"** para o padrão e não crie outra sem ADR.

| Família | Onde vale | O que muda | Decisão |
| :-- | :-- | :-- | :-- |
| Dark Tech | todas as outras páginas | fundo `#0d1117`, acentos `#007bff` e `#8a2be2` | `STYLE_GUIDE.md` |
| `hm-` Aizome + Kin | `src/index.html`, `src/home.css` | um só dourado por quadro; cores só no `:root` de `src/home.css` (`tests/home.tokens.test.mjs`) | [`SDD-nova-home`](docs/specs/pages/portfolio/SDD-nova-home.md) §13 e §14 |
| `pf-` Mapa de Linhas | `src/curriculo.html`, `src/index.css` | 7 cores de categoria `--pf-l-*`, com contraste ≥ 4,5:1 (`tests/portfolio.tokens.test.mjs`) | [`ADR-pf-001`](docs/specs/pages/portfolio/ADR-pf-001-paleta-de-linhas.md) |
| `ap-` Apresentação | `src/apresentacao.html`, `src/apresentacao.css`, `src/js/apresentacao/` | paleta própria e contraste 7:1 na Camada 3; nenhum hexadecimal fora do CSS (`scripts/guard-ap-tokens.mjs`, `tests/apresentacao.tokens.test.mjs`) | [`ADR-ap-001`](docs/specs/pages/apresentação/ADR-ap-001-namespace-e-excecao-dark-tech.md) |

Cada página usa um prefixo de classe próprio (por exemplo `.ra-`), para o estilo não vazar.

**Páginas com corpo gerado.** Não edite entre os marcadores:

- `src/index.html` (bloco `HM:*`) e `public/index.md`: saem de `scripts/home/gen-home.mjs`, a partir do `cv.json`, do YAML e de `scripts/home/home.data.mjs`. As imagens são capturas do próprio site (`scripts/home/capturas.mjs`). Nenhuma é gerada por IA.
- `src/curriculo.html` (bloco `PF:*`): sai de `scripts/gen-portfolio.mjs`, a partir de `public/cv.json`.

## 5. O gêmeo `/en/`

Toda edição em ativo público em português (`src/*.html`, `public/*.md`, `cv.json`, `star.json`, `llms*.txt`, `cv-for-ai.md`) deixa o espelho em inglês velho. Espelho velho está publicado e engana o leitor.

- **Com o Argos na máquina:** `npm run i18n:sync && npm run i18n:check`.
- **Sem o Argos (nuvem):** ponha `[i18n-sync]` na mensagem do último commit, envie a branch `claude/**`, espere o workflow [`i18n-sync.yml`](.github/workflows/i18n-sync.yml) e rode `git pull`. **Só depois abra o PR**: o commit do robô não dispara o gate.
- **Se o PR abrir com espelho pendente**, diga isso no PR.

Nunca edite `src/en/` nem `public/en/`. Corrija o português.

## 6. Validar, publicar e voltar atrás

```bash
npm run gen                       # regrava todos os arquivos gerados, na ordem certa
npm run gate                      # só as páginas alteradas; escala sozinho se mudar arquivo compartilhado
npm run gate -- --no-e2e          # tudo menos o Playwright
npm run gate -- --full            # suíte inteira
```

- **O deploy não espera o Quality Gate completo** (decisão D3 da [evolução v2.0](docs/specs/evolucao-v2/ESPECIFICACAO.md)). O que impede a publicação é build quebrado, artefato inválido, segredo ou exclusão indevida. Falha de conteúdo ou de interface se corrige no PR seguinte.
- **Isso não dispensa o gate.** Rode o que a máquina permitir e declare no PR o que não rodou.
- **Voltar atrás:** Actions → Deploy → Run workflow, com o `sha` da release anterior.

| Risco | Exemplo | Tratamento |
| :-- | :-- | :-- |
| R1 | página, estilo, gerador de conteúdo | PR comum |
| R2 | workflow, deploy, função de borda, dependência | PR que diz como voltar atrás e o que foi testado |
| R3 | IAM, OIDC, política ou versionamento de bucket, DNS, WAF, apagar versão ou backup | Separado do PR comum. **Só com autorização explícita do Issei** |

Mudança na AWS: atualize a spec, escreva um `.sh` que rode no **AWS CloudShell** em `infra/scripts/`, declare o `Content-Type` quando enviar arquivo e deixe a lista de conferência. Não rode a mudança sem a autorização.

O PR segue o modelo [`.github/pull_request_template.md`](.github/pull_request_template.md). Commits em Conventional Commits, em português.

## 7. Texto

PT-BR controlado: linguagem simples, frase direta, um termo por conceito, afirmação verificável.
Tom de engenharia, não de marketing. O texto autoral é do Issei: proponha a mudança, não reescreva em silêncio.

## 8. Memória do projeto

Fatos e decisões duráveis ficam em `knowledge/`, no formato OKF v0.2. Conversa e estado de tarefa não entram.

1. **Procure antes de escrever.** Leia as descrições em [`knowledge/index.md`](knowledge/index.md) e abra só o conceito que interessa. Prefira atualizar a criar.
2. **Declare a origem:** `generated: { by: "<agente>", at: "<data ISO>" }`. Nunca escreva `verified:` no lugar de uma pessoa.
3. **Ao criar ou mudar um conceito,** atualize `knowledge/index.md` e `knowledge/log.md`.
4. **Norma não mora aqui.** Se a lição virou regra, ela vai para a spec ou para este arquivo, e o conceito aponta para lá.

## Ferramentas opcionais

Nenhuma delas é requisito. Se a ferramenta não existir na máquina, use a alternativa e siga. **Não instale** só por causa desta lista.

| Ferramenta | Para quê | Sem ela |
| :-- | :-- | :-- |
| `okf` | Buscar e validar `knowledge/` (`okf search "<termo>"`, `make validate`) | `knowledge/index.md` e `tests/governanca.test.mjs` |
| CodeGraph (`codegraph explore "<pergunta>"` ou MCP `codegraph_explore`) | Achar símbolos e quem os chama. Não lê HTML | busca no texto e leitura do arquivo |
| Graphicle (MCP `graphicle` ou `graphicle context "<pergunta>"`) | Achar o código de uma tarefa. Só existe na máquina do Issei | busca no texto e leitura do arquivo |
| `rtk` | Encurtar a saída dos comandos | o comando sem o prefixo |

## Mapa de pastas

| Pasta | Conteúdo |
| :-- | :-- |
| `src/` | Páginas, estilos e módulos. `src/en/`, `src/videos/` e `src/temas/` são gerados |
| `public/` | Arquivos servidos como estão. `public/en/`, `llms.txt`, `llms-full.txt` e outros são gerados |
| `content/` | Fonte dos artigos, vídeos e temas |
| `specs/` | YAML do ecossistema: fonte da lista de conteúdos |
| `docs/` | Especificações, acessibilidade, decisões e arquivo |
| `scripts/` | Geradores, gate, deploy, SEO e tradução |
| `tests/` | Playwright (`*.spec.js`) e invariantes (`*.test.mjs`) |
| `infra/` | Função de borda e scripts para o CloudShell |
| `knowledge/` | Memória do projeto |
| `.claude/` | Skills, subagentes, hooks e permissões do Claude Code |
| `.agents/skills/` | Skill do OKF, no formato comum a outros agentes |
