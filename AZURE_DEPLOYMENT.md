# Azure Static Web App Deployment Guide

## Overview
This guide walks you through setting up CI/CD deployment for your React application to Azure Static Web App using GitHub Actions.

## Prerequisites
- GitHub repository
- Azure subscription
- Azure Static Web App created

## Step 1: Create Azure Static Web App

1. Go to [Azure Portal](https://portal.azure.com)
2. Click "Create a resource" → Search for "Static Web App"
3. Fill in the details:
   - **Resource Group**: Create new or select existing
   - **Name**: `po` (must be globally unique)
   - **Plan**: Free
   - **Region**: UAE North (or closest to you)
4. Click "Sign in with GitHub" and authorize Azure
5. Select:
   - **Organization**: Your GitHub account
   - **Repository**: Your repo name
   - **Branch**: main
6. Under "Build Details":
   - **Build Presets**: React
   - **App location**: `/` (root)
   - **API location**: Leave empty (if no backend)
   - **Output location**: `dist`
7. Click "Review + create" → "Create"

## Step 2: Get Deployment Token

1. Go to your Static Web App in Azure Portal
2. Click **"Manage deployment token"** (top right)
3. Copy the token (starts with `SharedAccessSignature`)
4. Keep it secure - you'll need it for GitHub

## Step 3: Set GitHub Secrets

1. Go to your GitHub repository
2. Navigate to **Settings** → **Secrets and variables** → **Actions**
3. Click "New repository secret" and add:

   **Secret: `AZURE_STATIC_WEB_APPS_TOKEN`**
   - Value: Paste the deployment token you copied above

That's it! The workflow will automatically use this token to deploy.

## Step 4: Update Workflow File

The workflow file [.github/workflows/deploy-azure.yml](.github/workflows/deploy-azure.yml) is already configured for Static Web App deployment.

Key features:
- Builds your React app to the `dist/` folder
- Automatically deploys on push to `main` branch
- Uses the `AZURE_STATIC_WEB_APPS_TOKEN` secret

## Step 5: Push to GitHub

1. Ensure you have a `main` branch (or update the workflow)
2. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Add GitHub Actions workflow for Static Web App"
   git push origin main
   ```

## Step 6: Monitor Deployment

1. Go to your GitHub repository
2. Click the "Actions" tab
3. You'll see "Build and Deploy to Azure Static Web App" workflow running
4. Check the workflow for build/deploy details
5. Once complete, your app is live at the URL shown in Azure Portal

## Benefits of Static Web App

✅ **Free tier available** - Perfect for React SPAs
✅ **Automatic builds** - No manual configuration needed
✅ **Built-in routing** - Handles React Router automatically
✅ **SSL certificates** - HTTPS by default
✅ **Global distribution** - CDN-backed delivery
✅ **Staging environments** - Pull request previews
✅ **No server management** - Fully managed service

## Troubleshooting

### Deployment fails with "Invalid token"
- Regenerate the deployment token from Azure Portal
- Update the `AZURE_STATIC_WEB_APPS_TOKEN` secret in GitHub

### App shows 404 or blank page
- Static Web App automatically handles React routing
- Check the `dist/` folder is created correctly: `npm run build`
- Verify output location is `dist` in Azure

### Build fails in GitHub Actions
- Check Node version matches your local setup
- Ensure all dependencies are installed: `npm ci`
- Check build command runs successfully locally: `npm run build`

### Environment Variables
If you need environment variables:
1. Add them in Azure Portal → Static Web App → Configuration
2. Reference them in your React code using `import.meta.env.VITE_*`
3. Create a `.env.local` file for local development

## No web.config needed!

Static Web Apps automatically handles:
- React Router routing
- SPA rewrite rules
- Static file caching
- MIME types

You don't need `web.config` for Static Web Apps.

## Workflow Triggers

The workflow currently runs on:
- **Push to main branch** - Full build and deployment
- **Pull requests to main** - Build only (no deployment)
- **Manual trigger** - Via GitHub Actions tab

To modify, edit [.github/workflows/deploy-azure.yml](.github/workflows/deploy-azure.yml)

## Next Steps

1. ✅ Create Azure Static Web App
2. ✅ Get deployment token
3. ✅ Add GitHub secret `AZURE_STATIC_WEB_APPS_TOKEN`
4. ✅ Workflow file configured: [.github/workflows/deploy-azure.yml](.github/workflows/deploy-azure.yml)
5. ✅ Push code to GitHub
6. ✅ Monitor Actions tab for deployment
7. ✅ App goes live automatically!
