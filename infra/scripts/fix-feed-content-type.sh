#!/usr/bin/env bash
# fix-feed-content-type.sh — corrige o Content-Type dos feeds RSS no S3.
#
# O aws s3 sync deduz o Content-Type pela extensão; .xml cai em
# application/xml (ou binary/octet-stream em alguns ambientes), mas
# leitores de feed exigem application/rss+xml.
#
# Uso (AWS CloudShell):
#   export S3_BUCKET_NAME=<bucket>
#   bash infra/scripts/fix-feed-content-type.sh
#
# Conferência:
#   curl -sI https://mauricio.issei.com.br/feed.xml | grep content-type
#   curl -sI https://mauricio.issei.com.br/en/feed.xml | grep content-type
#
# Referências: SDD-feed.md §7.2, RF-FD-30.

set -euo pipefail

BUCKET="${S3_BUCKET_NAME:?Defina S3_BUCKET_NAME antes de rodar este script}"

for f in feed.xml en/feed.xml; do
  echo "Corrigindo Content-Type: s3://$BUCKET/$f"
  aws s3 cp "s3://$BUCKET/$f" "s3://$BUCKET/$f" \
    --content-type "application/rss+xml; charset=utf-8" \
    --metadata-directive REPLACE
done

echo "Feito. Confira:"
echo "  curl -sI https://mauricio.issei.com.br/feed.xml | grep content-type"
echo "  curl -sI https://mauricio.issei.com.br/en/feed.xml | grep content-type"
