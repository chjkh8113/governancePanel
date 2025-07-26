# Production Deployment Commands for Ubuntu 22

## Using Modern Docker Compose (v2)

### 1. Stop Current Services
```bash
docker compose -f docker-compose.prod.yml down
```

### 2. Pull Latest Code
```bash
git pull origin main
```

### 3. Build Frontend with No Cache
```bash
docker compose -f docker-compose.prod.yml build --no-cache frontend
```

### 4. Start All Services
```bash
docker compose -f docker-compose.prod.yml up -d
```

### 5. Check Service Status
```bash
docker compose -f docker-compose.prod.yml ps
```

### 6. View Logs
```bash
# All services
docker compose -f docker-compose.prod.yml logs

# Frontend only
docker compose -f docker-compose.prod.yml logs frontend

# Follow logs in real-time
docker compose -f docker-compose.prod.yml logs -f frontend
```

### 7. Verify Frontend is Running
```bash
# Check if nginx is responding
curl -I http://localhost:80

# Check if static files are served
curl -I http://localhost/site.webmanifest
curl -I http://localhost/css/fonts/sans-light/IRANSans.woff2
```

### 8. If Issues Persist
```bash
# Enter the frontend container
docker compose -f docker-compose.prod.yml exec frontend sh

# Inside container, check nginx logs
cat /var/log/nginx/error.log

# Check if files exist
ls -la /usr/share/nginx/html/
ls -la /usr/share/nginx/html/css/fonts/
```

### 9. Clean Rebuild (if needed)
```bash
# Stop and remove everything
docker compose -f docker-compose.prod.yml down -v

# Remove old images
docker image prune -a

# Rebuild from scratch
docker compose -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.prod.yml up -d
```

## Quick Troubleshooting

### React Hooks Error
If you still see React hooks errors:
1. Clear browser cache completely (Ctrl+Shift+Delete)
2. Check for duplicate React in container:
   ```bash
   docker compose -f docker-compose.prod.yml exec frontend sh -c "cd /usr/share/nginx/html && find . -name 'react*.js' | head -20"
   ```

### Missing Files (404)
If fonts or webmanifest are 404:
1. Check if files were copied during build:
   ```bash
   docker compose -f docker-compose.prod.yml exec frontend ls -la /usr/share/nginx/html/site.webmanifest
   ```

2. Rebuild frontend image:
   ```bash
   docker compose -f docker-compose.prod.yml build --no-cache frontend
   ```

### View Real-time Logs
```bash
docker compose -f docker-compose.prod.yml logs -f --tail=100
```