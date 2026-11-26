#!/usr/bin/env bash
# Despliegue manual de emergencia. El camino normal es hacer push a main:
# GitHub Actions publica solo (.github/workflows/deploy.yml).
#
# Uso: S3_BUCKET=... CLOUDFRONT_DISTRIBUTION_ID=... bash scripts/deploy.sh
# (los valores están en GitHub: Settings > Secrets and variables > Actions > Variables)
set -euo pipefail

: "${S3_BUCKET:?Falta S3_BUCKET}"
: "${CLOUDFRONT_DISTRIBUTION_ID:?Falta CLOUDFRONT_DISTRIBUTION_ID}"
export AWS_PROFILE="${AWS_PROFILE:-yu}"
export AWS_REGION="us-east-1"

cd "$(dirname "$0")/.."
rm -rf dist
npx astro build

aws s3 sync dist/_astro "s3://$S3_BUCKET/_astro" --cache-control "public,max-age=31536000,immutable" --only-show-errors
aws s3 sync dist "s3://$S3_BUCKET" \
  --exclude "_astro/*" --exclude "logos/*" --exclude ".hallmark/*" \
  --cache-control "public,max-age=300" --delete --only-show-errors

aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" --paths "/*" --query 'Invalidation.Id' --output text
echo "Publicado en https://automatiza.ec"
