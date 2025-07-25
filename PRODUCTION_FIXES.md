# Production Server Fixes

This document outlines the fixes applied to resolve production server deployment issues on Ubuntu with Docker Compose.

## Issues Fixed

### 1. Docker Compose Version Warning
**Issue**: `WARN: version is obsolete`
**Fix**: Removed `version: '3.8'` from docker-compose files as it's no longer required in modern Docker Compose

### 2. npm ci Command Syntax Error
**Issue**: `npm warn invalid config only="production=false"`
**Fix**: Changed `npm ci --only=production=false` to `npm ci --include=dev`

### 3. Node.js Version Compatibility
**Issue**: Node 18 incompatible with newer packages requiring Node 20+
**Fix**: Updated both Dockerfile and Dockerfile.dev to use `node:20-alpine`

### 4. Network Connectivity Issues
**Issue**: `npm error network read ECONNRESET`
**Fix**: Added npm retry configuration:
```bash
npm config set fetch-retry-mintimeout 20000
npm config set fetch-retry-maxtimeout 120000
npm config set fetch-retries 3
```

### 5. Package Installation Optimization
**Fix**: Added `--no-audit --no-fund` flags to speed up installation and reduce network requests

## Files Modified
- `docker-compose.yml` - Removed version field
- `docker-compose.prod.yml` - Removed version field
- `frontend/Dockerfile` - Updated Node version and npm config
- `frontend/Dockerfile.dev` - Updated Node version and npm config

## Deployment Commands
For production deployment:
```bash
# Use production compose file
docker compose -f docker-compose.prod.yml up -d --build

# Or use the deployment script
./scripts/deploy-prod.sh
```

## Testing
After applying these fixes:
1. The version warning should disappear
2. npm ci should complete successfully without syntax errors
3. Network connectivity issues should be resolved with retry logic
4. Build times should be faster with --no-audit --no-fund flags