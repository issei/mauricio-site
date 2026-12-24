#!/usr/bin/env bash
# inventario-recuperacao.sh — o que dá para recuperar no bucket do site e o que a role
# de deploy consegue destruir. SÓ LEITURA: apenas get, list e describe.
# Spec: docs/specs/evolucao-v2/ESPECIFICACAO.md §5.5, DEP-03, DEP-04, DEP-06.
#
# Uso (AWS CloudShell):
#   export S3_BUCKET_NAME=<bucket>  ROLE=<nome da role de deploy>
#   bash inventario-recuperacao.sh
#
# A saída traz nomes de recursos. Não a publique.
set -uo pipefail
B="${S3_BUCKET_NAME:?Defina S3_BUCKET_NAME}"
ver() { echo; echo "── $1"; shift; "$@" 2>&1 || true; }

ver "Versionamento (vazio = nunca foi ligado)" aws s3api get-bucket-versioning --bucket "$B"
ver "Lifecycle (retenção de versões antigas)" aws s3api get-bucket-lifecycle-configuration --bucket "$B"
ver "Bloqueio de acesso público" aws s3api get-public-access-block --bucket "$B"
ver "A política do bucket é pública?" aws s3api get-bucket-policy-status --bucket "$B"
ver "Objetos em static/ (fora do Git, sem cópia no build)" \
  aws s3api list-objects-v2 --bucket "$B" --prefix static/ --query '[length(Contents), sum(Contents[].Size)]' --output text

if [ -n "${ROLE:-}" ]; then
  ver "Quem pode assumir a role" aws iam get-role --role-name "$ROLE" --query 'Role.AssumeRolePolicyDocument.Statement[].Condition'
  for p in $(aws iam list-role-policies --role-name "$ROLE" --query 'PolicyNames[]' --output text); do
    ver "Política inline: $p" aws iam get-role-policy --role-name "$ROLE" --policy-name "$p" --query PolicyDocument
  done
  ver "Políticas anexadas" aws iam list-attached-role-policies --role-name "$ROLE" --query 'AttachedPolicies[].PolicyName'
fi

cat <<'FIM'

── Conferir
[ ] Versionamento "Enabled": objeto apagado ou sobrescrito tem volta.
[ ] Lifecycle guarda versões não atuais por prazo suficiente.
[ ] A role NÃO tem s3:DeleteObjectVersion, s3:PutBucketVersioning,
    s3:PutLifecycleConfiguration, s3:* nem ações de IAM.
[ ] A condição "sub" cita só issei/mauricio-site e o ambiente production.
FIM
