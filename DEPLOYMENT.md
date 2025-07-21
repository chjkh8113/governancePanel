# Deployment Instructions

This document explains how to deploy the application in different environments.

## Issue #24 Resolution

**Problem**: Production deployment shows "Failed to resolve import 'lucide-react'" error.

**Root Cause**: 
- Using wrong Docker Compose configuration for production
- Node modules volume mounting issues in development mode
- Vite development server running with production NODE_ENV

**Solution**: Use the correct compose file for your environment.

## Development Deployment

For development with hot reload:

```bash
# Use development compose file (default)
docker compose up -d

# Or explicitly specify development file
docker compose -f docker-compose.yml up -d
```

This runs:
- Frontend in development mode with Vite dev server
- Hot reload enabled
- Source code mounted as volumes
- Node modules properly isolated

## Production Deployment

For production deployment:

```bash
# Use production compose file
docker compose -f docker-compose.prod.yml up -d
```

This runs:
- Frontend built and served via Nginx
- Optimized production builds
- No source code mounting
- Better performance and security

## Key Differences

| Environment | Compose File | Frontend Server | Hot Reload | Performance |
|-------------|--------------|-----------------|------------|-------------|
| Development | `docker-compose.yml` | Vite dev server | Yes | Slower |
| Production | `docker-compose.prod.yml` | Nginx | No | Faster |

## Troubleshooting

### "Failed to resolve import" errors

If you see import resolution errors like the lucide-react issue:

1. **Check which compose file you're using**:
   ```bash
   docker compose ps
   ```

2. **For development issues**:
   ```bash
   # Rebuild with no cache
   docker compose build --no-cache frontend
   docker compose up -d
   ```

3. **For production issues**:
   ```bash
   # Use production compose file
   docker compose -f docker-compose.prod.yml build --no-cache
   docker compose -f docker-compose.prod.yml up -d
   ```

### Clear Docker volumes

If dependencies are still not resolved:

```bash
# Stop containers
docker compose down

# Remove volumes (this will delete your database data!)
docker volume prune

# Rebuild and restart
docker compose build --no-cache
docker compose up -d
```

## Environment Variables

### Development
- `NODE_ENV=development`
- `DOCKER_ENV=true` (enables container networking)

### Production
- Uses environment variables from `.env` file or system
- `POSTGRES_PASSWORD` should be set for security

## Port Mapping

| Service | Development | Production |
|---------|-------------|------------|
| Frontend | 3000:3000 | 80:80 |
| Backend | 8080:8080 | Internal only |
| Database | 5432:5432 | Internal only |

## Health Checks

Production deployment includes health checks:
- Backend: `/api/health` endpoint
- Database: PostgreSQL ready check
- Automatic restart on failure

## Best Practices

1. **Always use production compose for production**: Never use `docker-compose.yml` in production
2. **Set secure passwords**: Use strong passwords in production environment
3. **Monitor logs**: Check container logs regularly
4. **Backup database**: Regular backups of postgres_data volume
5. **Update regularly**: Keep base images and dependencies updated

## Quick Commands

```bash
# Development
npm run dev                                    # Local development
docker compose up -d                           # Docker development

# Production  
docker compose -f docker-compose.prod.yml up -d   # Docker production

# Debugging
docker compose logs frontend                   # View frontend logs
docker compose logs backend                    # View backend logs
docker compose exec frontend sh               # Shell into frontend container
```