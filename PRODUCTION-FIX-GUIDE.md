# Production React Hooks Error Fix Guide

## Issue Summary
- **Error**: "Invalid hook call" and "Cannot read properties of null (reading 'useContext')"
- **Environment**: Ubuntu 22 production server
- **Root Causes**: 
  1. React version mismatch (18.2.0 vs 18.3.1)
  2. Missing static files (site.webmanifest, fonts)
  3. Potential duplicate React installations

## Changes Made

### 1. Fixed React Version Conflicts
- Updated `frontend/package.json` to use exact React version 18.3.1
- Removed conflicting `react-is` dependency

### 2. Updated Docker Configuration
- Modified `frontend/Dockerfile` to properly copy all static files
- Added explicit copying of webmanifest, fonts, and icon files

### 3. Enhanced Nginx Configuration
- Added proper mime type for `.webmanifest` files
- Added caching rules for static assets including fonts
- Configured proper headers for font files

## Deployment Steps for Ubuntu 22 Production

### Step 1: Clean Build Environment
```bash
# SSH into your Ubuntu server
cd /path/to/governancePanel

# Clean previous builds
cd frontend
rm -rf node_modules package-lock.json dist
```

### Step 2: Install Dependencies with Exact Versions
```bash
# Install dependencies
npm install --no-audit --no-fund

# Verify single React version
npm ls react | grep -E "react@" | sort | uniq -c
# Should show only one version: react@18.3.1
```

### Step 3: Build Production Bundle
```bash
# Build the application
npm run build

# Verify critical files exist
ls -la dist/site.webmanifest
ls -la dist/css/fonts/sans-light/
```

### Step 4: Deploy with Docker (Recommended)
```bash
# From project root
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml build --no-cache frontend
docker-compose -f docker-compose.prod.yml up -d
```

### Step 5: Alternative - Manual Deployment
If not using Docker, ensure your web server (nginx/apache):

1. **Serves static files correctly**:
   ```nginx
   location ~* \.(woff|woff2|ttf|eot|webmanifest)$ {
       add_header Access-Control-Allow-Origin *;
       expires 1y;
   }
   ```

2. **Has correct mime types**:
   ```nginx
   types {
       application/manifest+json webmanifest;
       font/woff woff;
       font/woff2 woff2;
   }
   ```

3. **Serves index.html for React routes**:
   ```nginx
   try_files $uri $uri/ /index.html;
   ```

## Verification Script
Run the included verification script before deployment:
```bash
chmod +x scripts/verify-production-build.sh
./scripts/verify-production-build.sh
```

## Troubleshooting

### If React hooks error persists:
1. Check browser console for multiple React versions:
   ```javascript
   window.React1 = require('react');
   window.React2 = require('react');
   console.log(window.React1 === window.React2); // Should be true
   ```

2. Clear browser cache completely

3. Check for CDN/external React scripts in index.html

### If fonts still 404:
1. Verify font files are in Docker image:
   ```bash
   docker exec app-frontend-prod ls -la /usr/share/nginx/html/css/fonts/
   ```

2. Check nginx access logs:
   ```bash
   docker logs app-frontend-prod
   ```

## Prevention
1. Always use exact versions in package.json for React
2. Test production builds locally before deployment
3. Use the self-hosted runner for CI/CD testing as per CLAUDE.md