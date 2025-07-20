# 🐳 Docker Compose Configuration Guide

This document explains the Docker Compose setup for the Governance Panel application and provides troubleshooting guidance.

## 🏗️ Architecture Overview

The application consists of three main services:

```mermaid
graph TD
    A[Frontend :3000] --> B[Backend :8080]
    B --> C[PostgreSQL :5432]
    D[Docker Compose] --> A
    D --> B
    D --> C
```

## 📁 Configuration Files

### Main Configuration
- **`docker-compose.yml`** - Main configuration for all environments
- **`docker-compose.override.yml.example`** - Example override configurations

### Validation & Scripts
- **`scripts/validate-docker-compose.sh`** - Comprehensive validation script
- **`.github/workflows/ci-cd.yml`** - CI/CD pipeline with Docker validation

## 🚀 Quick Start

### Basic Deployment
```bash
# Start all services
docker compose up -d

# View logs
docker compose logs -f

# Stop all services
docker compose down
```

### Development Mode
```bash
# Start with override for development
cp docker-compose.override.yml.example docker-compose.override.yml
# Edit docker-compose.override.yml as needed
docker compose up -d
```

## 🔧 Service Configuration

### Frontend Service
```yaml
frontend:
  build:
    context: ./frontend
    dockerfile: Dockerfile.dev
  container_name: app-frontend
  environment:
    NODE_ENV: production
    # VITE_API_URL: http://localhost:8080  # Optional override
  ports:
    - "3000:3000"
```

**Key Features:**
- **Dynamic Host Detection**: Automatically detects backend URL
- **Environment Override**: Use `VITE_API_URL` to override automatic detection
- **Development Ready**: Works with hot reload in development mode

### Backend Service
```yaml
backend:
  build:
    context: ./backend
    dockerfile: Dockerfile
  container_name: app-backend
  environment:
    DATABASE_URL: postgres://user:password@postgres:5432/appdb?sslmode=disable
    PORT: 8080
  ports:
    - "8080:8080"
```

### Database Service
```yaml
postgres:
  image: postgres:15-alpine
  container_name: app-postgres
  environment:
    POSTGRES_DB: appdb
    POSTGRES_USER: user
    POSTGRES_PASSWORD: password
  ports:
    - "5432:5432"
  volumes:
    - postgres_data:/var/lib/postgresql/data
```

## 🔍 Validation & Troubleshooting

### Automatic Validation
```bash
# Run comprehensive validation
./scripts/validate-docker-compose.sh

# Basic syntax check
docker compose config

# List all services
docker compose config --services

# Check specific service
docker compose config frontend
```

### Common Issues & Solutions

#### 1. **Environment Validation Error**
```bash
Error: services.frontend.environment must be a mapping
```

**Solution:**
```yaml
# ❌ Invalid - comments only
environment:
  # VITE_API_URL: value

# ✅ Valid - proper mapping
environment:
  NODE_ENV: production
  # VITE_API_URL: value  # Optional
```

#### 2. **Port Conflicts**
```bash
Error: bind: address already in use
```

**Solution:**
```bash
# Check what's using the port
sudo lsof -i :3000
sudo lsof -i :8080
sudo lsof -i :5432

# Stop conflicting services or change ports
```

#### 3. **Volume Permissions**
```bash
Error: permission denied
```

**Solution:**
```bash
# Fix volume permissions
sudo chown -R $USER:$USER ./frontend
sudo chown -R $USER:$USER ./backend

# Or use named volumes (recommended)
```

#### 4. **Network Connectivity**
```bash
Error: connection refused
```

**Solution:**
```bash
# Check service health
docker compose ps
docker compose logs backend
docker compose logs frontend

# Verify network
docker network ls
```

## 🌍 Environment Configurations

### Production Environment
```bash
# Create production override
cat > docker-compose.prod.yml << EOF
version: '3.8'
services:
  frontend:
    environment:
      NODE_ENV: production
      VITE_API_URL: https://api.yourdomain.com
  
  backend:
    environment:
      DATABASE_URL: postgres://prod_user:secure_pass@postgres:5432/prod_db?sslmode=require
EOF

# Deploy with production config
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### Development Environment
```bash
# Create development override
cat > docker-compose.dev.yml << EOF
version: '3.8'
services:
  frontend:
    environment:
      NODE_ENV: development
      VITE_DEBUG: true
    volumes:
      - ./frontend:/app:delegated
      - /app/node_modules
  
  backend:
    environment:
      DEBUG: true
    volumes:
      - ./backend:/app:delegated
EOF

# Deploy with development config
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d
```

### Testing Environment
```bash
# Create testing override
cat > docker-compose.test.yml << EOF
version: '3.8'
services:
  postgres:
    environment:
      POSTGRES_DB: testdb
      POSTGRES_USER: testuser
      POSTGRES_PASSWORD: testpass
  
  backend:
    environment:
      DATABASE_URL: postgres://testuser:testpass@postgres:5432/testdb?sslmode=disable
    command: ["go", "test", "-v", "./..."]
EOF

# Run tests
docker compose -f docker-compose.yml -f docker-compose.test.yml up --abort-on-container-exit
```

## 🔐 Security Best Practices

### 1. Environment Variables
```bash
# Use .env file for secrets (never commit to git)
cat > .env << EOF
POSTGRES_PASSWORD=your-secure-password
DATABASE_URL=postgres://user:your-secure-password@postgres:5432/appdb?sslmode=disable
EOF

# Reference in docker-compose.yml
environment:
  POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
```

### 2. Network Security
```yaml
# Create custom network
networks:
  app-network:
    driver: bridge

services:
  frontend:
    networks:
      - app-network
  backend:
    networks:
      - app-network
  postgres:
    networks:
      - app-network
```

### 3. Volume Security
```yaml
# Use named volumes for data persistence
volumes:
  postgres_data:
    driver: local
  backend_uploads:
    driver: local
```

## 📊 Monitoring & Logging

### Health Checks
```yaml
healthcheck:
  test: ["CMD", "curl", "-f", "http://localhost:8080/api/health"]
  interval: 30s
  timeout: 10s
  retries: 3
  start_period: 40s
```

### Logging Configuration
```yaml
logging:
  driver: "json-file"
  options:
    max-size: "10m"
    max-file: "3"
```

### Monitoring Commands
```bash
# Monitor resource usage
docker stats

# Follow logs
docker compose logs -f --tail=100

# Check service health
docker compose ps
```

## 🔄 CI/CD Integration

The pipeline automatically validates Docker Compose configuration:

1. **Syntax Validation**: `docker compose config`
2. **Service Check**: `docker compose config --services`  
3. **Comprehensive Validation**: `./scripts/validate-docker-compose.sh`
4. **Port Conflict Detection**: Automated checks
5. **Environment Validation**: Ensures all required variables are present

### GitHub Actions Integration
```yaml
validate-docker-compose:
  runs-on: ubuntu-latest
  steps:
    - name: Checkout code
      uses: actions/checkout@v4
    - name: Validate Docker Compose syntax
      run: docker compose config
    - name: Run comprehensive validation
      run: ./scripts/validate-docker-compose.sh
```

## 🛠️ Advanced Configuration

### Custom Networks
```yaml
networks:
  frontend-net:
  backend-net:
  
services:
  frontend:
    networks:
      - frontend-net
  backend:
    networks:
      - frontend-net
      - backend-net
  postgres:
    networks:
      - backend-net
```

### Load Balancing
```yaml
services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - frontend
      - backend
```

### Scaling
```bash
# Scale backend service
docker compose up -d --scale backend=3

# With load balancer
docker compose -f docker-compose.yml -f docker-compose.scale.yml up -d
```

## 📚 Additional Resources

- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Docker Compose File Reference](https://docs.docker.com/compose/compose-file/)
- [Docker Best Practices](https://docs.docker.com/develop/best-practices/)
- [Container Security](https://docs.docker.com/engine/security/)