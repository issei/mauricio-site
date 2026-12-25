# CI/CD & OIDC Specification

Este documento detalha a configuração de Integração Contínua e Deploy Contínuo (CI/CD) utilizando **GitHub Actions** e autenticação segura via **OIDC (OpenID Connect)** com a AWS.

## Fluxo de Autenticação (OIDC)

O método tradicional de usar `AWS_ACCESS_KEY_ID` e `AWS_SECRET_ACCESS_KEY` está **obsoleto** neste projeto por motivos de segurança. Utilizamos OIDC para que o GitHub solicite um token temporário diretamente à AWS.

### Como Funciona
1.  O GitHub Actions inicia o job `deploy`.
2.  A action `aws-actions/configure-aws-credentials` solicita um token JWT ao provedor OIDC do GitHub.
3.  A AWS valida o token JWT e verifica se o repositório/branch corresponde à regra de confiança (Trust Policy) da role IAM.
4.  Se validado, a AWS retorna credenciais temporárias para o GitHub Runner assumir a role.

### Configuração Necessária

No arquivo `.github/workflows/deploy.yml`:

```yaml
permissions:
  id-token: write   # Permite solicitar o JWT ao GitHub
  contents: read    # Permite ler o código
```

E na step de configuração:

```yaml
- name: Configure AWS Credentials
  uses: aws-actions/configure-aws-credentials@v4
  with:
    role-to-assume: ${{ secrets.AWS_ROLE_ARN }}
    aws-region: ${{ secrets.AWS_REGION }}
```

## Secrets do Repositório

As seguintes secrets devem estar configuradas no GitHub (Settings > Secrets and variables > Actions):

| Secret Name | Descrição | Exemplo |
| :--- | :--- | :--- |
| `AWS_ROLE_ARN` | ARN da Role IAM criada na AWS para confiar neste repo. | `arn:aws:iam::123456789012:role/GitHubDeployRole` |
| `AWS_REGION` | Região AWS onde o S3/CloudFront estão. | `us-east-1` |
| `S3_BUCKET_NAME` | Nome do bucket S3 de origem. | `mauricio-issei-site-origin` |
| `CLOUDFRONT_DISTRIBUTION_ID` | ID da distribuição CloudFront. | `E1A2B3C4D5E6F` |

## Pipeline de Deploy (`deploy.yml`)

O deploy roda a cada **push na `main`** ou à mão, em **Actions → CI/CD - Deploy to AWS → Run workflow**.
Ele **não espera o Quality Gate** (decisão D3 da [especificação de evolução v2.0](evolucao-v2/ESPECIFICACAO.md)). Falha de conteúdo, acessibilidade ou interface se corrige no PR seguinte.

O que impede a publicação:

- build quebrado;
- artefato sem as entradas essenciais, ou com um possível segredo;
- teste da função de borda reprovado;
- release mais velha que a que está no ar;
- plano de exclusão que alcança `static/`.

### Job `build` (sem credencial da AWS)

`npm ci` e o build executam código de terceiros. Por isso este job não pode pedir o token OIDC.
Ele gera `dist/release.json` (SHA da release) e guarda dois artefatos por 90 dias: `site-<sha>` e `manifesto-<sha>` (lista de arquivos).

### Job `deploy` (ambiente `production`)

1. Baixa e verifica o artefato (`scripts/deploy/artefato.mjs`) e testa a função de borda.
2. Lê `/release.json` no site e baixa o manifesto da release anterior.
3. Assume a role via OIDC.
4. **Envia** `dist/` ao S3 sem apagar nada e corrige os `Content-Type` (`publicar.sh enviar`).
5. **Publica a CloudFront Function** `MarkdownCovert`: `update-function`, `test-function` em DEVELOPMENT, `publish-function` para LIVE.
   A role precisa de `cloudfront:DescribeFunction`, `UpdateFunction`, `TestFunction` e `PublishFunction`, só nessa função.
6. **Apaga** o que saiu do site (`publicar.sh excluir`).
7. Grava `release.json` por último, invalida o cache e espera.
8. Roda o **smoke** (`scripts/deploy/smoke.mjs`), escreve o resumo com o tempo desde o merge e avisa WebSub e IndexNow.

Um deploy roda por vez (`concurrency: deploy-producao`) e nunca é cancelado no meio. Se vários esperam, o GitHub mantém só o mais novo.

### O que o deploy pode apagar

| Objeto | Tratamento |
| :-- | :-- |
| Asset com hash em `assets/` | Apaga |
| Arquivo que está no manifesto da release anterior | Apaga. O build recria a partir do Git |
| Mais de 40 arquivos sem hash de uma vez | Mantém e avisa. Para apagar, rode à mão com `permitir_exclusoes` |
| Arquivo que nenhum manifesto conhece (envio manual) | Mantém e lista no log |
| `static/` | Nunca. Se o plano alcançar a pasta, o deploy para |

### Voltar para uma release anterior

1. Abra o resumo do último deploy bom e copie o SHA. O resumo de cada deploy traz também o SHA da release anterior.
2. Em **Run workflow**, informe `sha` com os 40 caracteres. O commit precisa fazer parte da `main`.
3. O deploy refaz o build daquele commit, republica páginas, metadados e função de borda, e apaga o que é da release nova.
4. Corrija a causa em um PR. **O próximo merge na `main` publica a `main` de novo.**

O retorno é uma decisão sua. Nenhum teste vermelho dispara retorno automático.
O retorno não recupera `static/`, que não está no Git, nem desfaz a exposição de um segredo: troque a credencial.

### Sinal de publicação incompleta

Se o job falhou depois de "Enviar ao S3", o bucket pode ter arquivos das duas versões. `/release.json` ainda mostra o SHA antigo.
Leia a causa e use **Re-run failed jobs**, ou volte para a release anterior.

### Aviso de falha

O workflow [`aviso-falhas.yml`](../../.github/workflows/aviso-falhas.yml) atende o DEP-12. Quando o deploy ou o Quality Gate da `main` falha, ele abre uma issue atribuída ao dono do repositório.
A issue traz o commit, o link do relatório, a etapa, a causa, o impacto e o caminho de correção. O aviso não bloqueia nem desfaz a publicação.

| Situação | O que acontece |
| :-- | :-- |
| Primeira falha | Abre uma issue. Há no máximo uma por workflow |
| Falha de novo em outro commit | Atualiza a issue e comenta |
| Um commit mais novo passa | Comenta e fecha a issue |
| O mesmo commit do Quality Gate passa na repetição | Comenta que o teste é instável. A issue fica aberta até alguém analisar e fechar |
| O mesmo commit do deploy passa na repetição | Comenta e fecha. O deploy depende de serviço externo, e repetir resolve |
| Execução cancelada, ou de PR | Nada |

O repositório é público, e a issue também. Ela só repete o que o log do Actions já mostra.

## Manutenção

### Se o deploy falhar na etapa de autenticação:
*   Verifique se o `AWS_ROLE_ARN` está correto.
*   Verifique na AWS IAM se a **Trust Relationship** da role permite a conta do GitHub e o repositório específico.

### Se o deploy falhar no build:
*   Execute `npm run build` localmente para depurar erros de código ou dependência.

## Intervenção Manual e Manutenção (CloudShell)

Sempre que uma alteração na infraestrutura for necessária fora do fluxo automático do GitHub Actions (ou para ajustes finos iniciais) que não seja para publicação de recurso estático e limpeza do cache do cloudfront (que o github actions já faz):

O bucket tem versionamento desde 24/12/2026 (`infra/scripts/ligar-versionamento.sh`): versão sobrescrita ou apagada fica 90 dias, e a role de deploy não pode apagá-la.
O inventário de recuperação (versionamento, retenção e permissões da role) sai de `infra/scripts/inventario-recuperacao.sh`, que só lê.

1. **Scripts Prontos**: O Agent deve fornecer um script shell (`.sh`) completo.
2. **Compatibilidade**: O script deve ser compatível com o **AWS CloudShell** (web terminal).
3. **Exemplo de Padrão (S3 Content-Type)**:
   ```bash
   aws s3 cp s3://BUCKET_NAME/ s3://BUCKET_NAME/ --exclude "*" --include "*.md" \
     --no-guess-mime-type --content-type "text/markdown; charset=utf-8" \
     --metadata-directive REPLACE --recursive
   ```
4. **CloudFront**: Comandos de invalidação devem acompanhar os scripts de atualização de arquivos.
