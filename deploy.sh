#!/bin/bash
set -e

echo "🚀 Deploying Neofork Landing Page"
echo "=================================="

# Build the Astro site
echo "📦 Building Astro site..."
npm run build

# Deploy infrastructure with Terraform
echo "☁️  Deploying infrastructure..."
terraform init -upgrade
terraform apply -auto-approve

# Get outputs from Terraform
BUCKET_NAME=$(terraform output -raw bucket_name)
DISTRIBUTION_ID=$(terraform output -raw cloudfront_distribution_id)

echo "📤 Syncing files to S3..."
aws s3 sync dist/ s3://${BUCKET_NAME}/ \
  --delete \
  --cache-control "public, max-age=31536000, immutable" \
  --exclude "*.html" \
  --exclude "*.xml" \
  --exclude "*.txt"

# Upload HTML files with shorter cache
aws s3 sync dist/ s3://${BUCKET_NAME}/ \
  --exclude "*" \
  --include "*.html" \
  --include "*.xml" \
  --include "*.txt" \
  --cache-control "public, max-age=0, must-revalidate"

echo "🔄 Invalidating CloudFront cache..."
aws cloudfront create-invalidation \
  --distribution-id ${DISTRIBUTION_ID} \
  --paths "/*" \
  --no-cli-pager

echo ""
echo "✅ Deployment complete!"
echo "🌐 Website: https://neofork.com"
echo ""
