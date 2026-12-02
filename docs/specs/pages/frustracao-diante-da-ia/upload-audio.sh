#!/usr/bin/env bash
# Envia o áudio da página "O que a frustração diante da IA revela sobre nós?" para o S3.
# Spec: docs/specs/pages/frustracao-diante-da-ia/SPEC.md
#
# Roda no AWS CloudShell ou em qualquer máquina com a AWS CLI autenticada.
# No CloudShell: Actions > Upload file > escolha o .m4a; ele vai para o diretório atual.
#
# Uso:
#   bash upload-audio.sh "O_que_a_raiva_da_IA_revela.m4a"           # dry-run
#   bash upload-audio.sh "O_que_a_raiva_da_IA_revela.m4a" --apply   # envia
set -euo pipefail

BUCKET="mauricio.issei.com.br"
DESTINO="static/audio/o-que-a-raiva-da-ia-revela.m4a"
ORIGEM="${1:?informe o caminho do .m4a}"

[[ -f "$ORIGEM" ]] || { echo "Arquivo não encontrado: $ORIGEM"; exit 1; }

if [[ "${2:-}" != "--apply" ]]; then
  echo "[DRY-RUN] $ORIGEM ($(du -h "$ORIGEM" | cut -f1)) -> s3://$BUCKET/$DESTINO (audio/mp4)"
  echo "Para enviar: bash $0 \"$ORIGEM\" --apply"
  exit 0
fi

aws s3 cp "$ORIGEM" "s3://$BUCKET/$DESTINO" \
  --content-type "audio/mp4" \
  --cache-control "public, max-age=31536000, immutable"

echo "=== Validação ==="
aws s3api head-object --bucket "$BUCKET" --key "$DESTINO" --query '{Tipo:ContentType,Bytes:ContentLength}'
echo "Confira no navegador: https://$BUCKET/$DESTINO (deve tocar, sem download forçado)."
