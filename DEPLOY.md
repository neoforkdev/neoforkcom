# Neofork Landing Page - Deployment Guide

## Architecture

This setup deploys a static Astro site to AWS using:
- **S3**: Static file hosting
- **CloudFront**: Global CDN with HTTPS
- **Route53**: DNS management for neofork.com
- **ACM**: SSL/TLS certificate

## Prerequisites

1. **AWS CLI** configured with credentials
2. **Terraform** installed
3. **Node.js** 18+ installed

## Initial Setup

```bash
# Install dependencies
npm install

# Initialize Terraform (first time only)
terraform init
```

## Deploy

### Option 1: Automated Deployment (Recommended)

```bash
./deploy.sh
```

This script will:
1. Build the Astro site (`npm run build`)
2. Deploy AWS infrastructure with Terraform
3. Sync files to S3 with optimized caching
4. Invalidate CloudFront cache

### Option 2: Manual Deployment

```bash
# 1. Build the site
npm run build

# 2. Deploy infrastructure
terraform apply

# 3. Get bucket name
BUCKET_NAME=$(terraform output -raw bucket_name)
DISTRIBUTION_ID=$(terraform output -raw cloudfront_distribution_id)

# 4. Sync files to S3
aws s3 sync dist/ s3://${BUCKET_NAME}/ --delete

# 5. Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id ${DISTRIBUTION_ID} --paths "/*"
```

## Development Workflow

```bash
# Start dev server
npm run dev

# Build locally
npm run build

# Preview build
npm run preview

# Deploy to production
./deploy.sh
```

## Terraform Outputs

After deployment, get useful information:

```bash
# Website URL
terraform output website_url

# S3 bucket name
terraform output bucket_name

# CloudFront distribution ID
terraform output cloudfront_distribution_id

# CloudFront domain
terraform output cloudfront_domain
```

## Cache Strategy

- **HTML/XML/TXT**: `max-age=0, must-revalidate` (always fresh)
- **Assets (CSS/JS/Images)**: `max-age=31536000, immutable` (1 year cache)

Astro's build output includes content hashes in filenames, making long cache times safe.

## Troubleshooting

### Certificate validation stuck
If ACM certificate validation hangs, check DNS records:
```bash
aws route53 list-resource-record-sets --hosted-zone-id $(terraform output -raw hosted_zone_id)
```

### CloudFront showing old content
Invalidate the cache:
```bash
aws cloudfront create-invalidation \
  --distribution-id $(terraform output -raw cloudfront_distribution_id) \
  --paths "/*"
```

### Check deployment status
```bash
terraform show
terraform state list
```

## Cost Estimate

- **S3**: ~$0.50/month (static files)
- **CloudFront**: ~$1-5/month (depends on traffic)
- **Route53**: $0.50/month (hosted zone)
- **ACM Certificate**: FREE

**Total**: ~$2-6/month for typical traffic

## Cleanup

To destroy all resources:
```bash
terraform destroy
```

⚠️ This will delete the S3 bucket, CloudFront distribution, and DNS records.

## CI/CD Integration

Add to GitHub Actions:

```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - uses: hashicorp/setup-terraform@v2
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      - run: npm install
      - run: ./deploy.sh
```

## Configuration

- **Region**: us-east-1
- **Domain**: neofork.com
