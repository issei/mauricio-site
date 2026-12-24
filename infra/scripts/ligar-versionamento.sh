#!/usr/bin/env bash
# ligar-versionamento.sh — guarda a versão anterior de cada arquivo do bucket do site.
# MUDANÇA R3 (docs/specs/evolucao-v2/ESPECIFICACAO.md §5.5): só rode com o aceite do Issei.
# APLICADA em 24/12/2026, com o aceite dele. Fica aqui como registro e para refazer.
#
# O que faz:
#   1. liga o versionamento do bucket;
#   2. cria a regra que apaga versões antigas depois de DIAS (padrão 90).
# O que não faz: não muda política, acesso público, role nem arquivo publicado.
#
# Uso (AWS CloudShell):
#   export S3_BUCKET_NAME=<bucket>
#   bash ligar-versionamento.sh
#
# Voltar atrás: o S3 não desliga o versionamento, só suspende.
#   aws s3api put-bucket-versioning --bucket "$S3_BUCKET_NAME" --versioning-configuration Status=Suspended
#   aws s3api delete-bucket-lifecycle --bucket "$S3_BUCKET_NAME"
set -euo pipefail
B="${S3_BUCKET_NAME:?Defina S3_BUCKET_NAME}"
DIAS="${DIAS:-90}"

# put-bucket-lifecycle-configuration substitui TODAS as regras. Se já existe alguma, pare.
if REGRAS="$(aws s3api get-bucket-lifecycle-configuration --bucket "$B" --query 'Rules[].ID' --output text 2>&1)"; then
  if [ "$REGRAS" = "versoes-antigas" ]; then echo "A regra já existe. Vou regravá-la com $DIAS dias."
  else echo "O bucket já tem regras de lifecycle ($REGRAS). Nada foi mudado." >&2; exit 1; fi
elif ! grep -q NoSuchLifecycleConfiguration <<<"$REGRAS"; then
  echo "Não consegui ler o lifecycle: $REGRAS" >&2; exit 1
fi

# A regra vem primeiro: assim nunca há versão guardada sem prazo.
aws s3api put-bucket-lifecycle-configuration --bucket "$B" --lifecycle-configuration "{
  \"Rules\": [{
    \"ID\": \"versoes-antigas\", \"Status\": \"Enabled\", \"Filter\": {},
    \"NoncurrentVersionExpiration\": {\"NoncurrentDays\": $DIAS},
    \"Expiration\": {\"ExpiredObjectDeleteMarker\": true},
    \"AbortIncompleteMultipartUpload\": {\"DaysAfterInitiation\": 7}
  }]
}"
aws s3api put-bucket-versioning --bucket "$B" --versioning-configuration Status=Enabled

echo "── Conferir"
echo "Versionamento: $(aws s3api get-bucket-versioning --bucket "$B" --query Status --output text)   (esperado: Enabled)"
echo "Prazo em dias: $(aws s3api get-bucket-lifecycle-configuration --bucket "$B" --query 'Rules[0].NoncurrentVersionExpiration.NoncurrentDays' --output text)   (esperado: $DIAS)"
