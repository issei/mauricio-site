#!/usr/bin/env bash
# Mutações do deploy no S3 — spec evolução v2.0, §5.4 e §5.5. Chamado por deploy.yml.
#   publicar.sh enviar      envia dist/ e corrige Content-Type. Não apaga nada.
#   publicar.sh excluir     apaga só o que exclusoes.mjs autoriza.
#   publicar.sh confirmar   grava release.json por último: ele só muda se o resto deu certo.
# Variáveis: BUCKET, DIST (padrão dist), MANIFESTO_ANTERIOR, PERMITIR_EXCLUSOES
set -euo pipefail
: "${BUCKET:?BUCKET não definido}"
DIST="${DIST:-dist}"
AQUI="$(cd "$(dirname "$0")" && pwd)"
# static/ é mantido à mão (docs/s3-migration/). release.json marca a release concluída.
FORA=(--exclude "static/*" --exclude "release.json")

tipo() { # tipo <arquivo> <content-type>
  [ -f "$DIST/$1" ] || { echo "sem $1 nesta release"; return 0; }
  aws s3 cp "$DIST/$1" "s3://$BUCKET/$1" --content-type "$2" --only-show-errors
}

case "${1:-}" in
  enviar)
    # O sync compara tamanho e data. Data nova em tudo garante o envio de um arquivo que
    # mudou sem mudar de tamanho, inclusive quando se volta para uma release antiga.
    find "$DIST" -type f -exec touch {} +
    aws s3 sync "$DIST/" "s3://$BUCKET" "${FORA[@]}" --no-progress --only-show-errors
    # O aws cli deduz o tipo pela extensão. Sem extensão vira binary/octet-stream e
    # validadores ARD/OAuth recusam (docs/AGENT_READINESS.md §8).
    for f in api-catalog agent-catalog oauth-authorization-server oauth-protected-resource openid-configuration; do
      tipo ".well-known/$f" "application/json"
    done
    # Leitores de feed exigem application/rss+xml (SDD-feed.md §7.2, RF-FD-30).
    for f in feed.xml en/feed.xml; do tipo "$f" "application/rss+xml; charset=utf-8"; done
    # O mimetypes do Python nem sempre conhece .avif (SDD-elementos-visuais §6).
    if [ -d "$DIST/img" ]; then
      for ext in avif webp; do
        aws s3 cp "$DIST/img" "s3://$BUCKET/img" --recursive --exclude "*" --include "*.$ext" \
          --content-type "image/$ext" --only-show-errors
      done
    fi
    ;;
  excluir)
    TMP="$(mktemp -d)"
    aws s3 sync "$DIST/" "s3://$BUCKET" --dryrun --delete "${FORA[@]}" > "$TMP/plano.txt"
    node "$AQUI/exclusoes.mjs" --bucket "$BUCKET" --manifesto "${MANIFESTO_ANTERIOR:-}" \
      --saida "$TMP/lotes" --permitir "${PERMITIR_EXCLUSOES:-false}" < "$TMP/plano.txt"
    for lote in "$TMP"/lotes/apagar-*.json; do
      [ -e "$lote" ] || continue
      # Sem VersionId: com versionamento ligado, isto só cria um delete marker.
      ERROS="$(aws s3api delete-objects --bucket "$BUCKET" --delete "file://$lote" --query 'length(Errors || `[]`)' --output text)"
      [ "$ERROS" = 0 ] || { echo "::error::$ERROS exclusão(ões) recusada(s) pelo S3"; exit 1; }
    done
    ;;
  confirmar)
    aws s3 cp "$DIST/release.json" "s3://$BUCKET/release.json" \
      --content-type "application/json" --cache-control "no-cache" --only-show-errors
    ;;
  *) echo "uso: publicar.sh enviar|excluir|confirmar" >&2; exit 2 ;;
esac
