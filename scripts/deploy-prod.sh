#!/bin/bash

# Production Deployment Script for Linux
# This script deploys the application using docker-compose in production mode

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}Starting Production Deployment...${NC}"

# Check if running on Linux
if [[ "$OSTYPE" != "linux-gnu"* ]]; then
    echo -e "${RED}Error: This script is designed for Linux environments${NC}"
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}Error: Docker is not installed${NC}"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker compose &> /dev/null; then
    echo -e "${RED}Error: Docker Compose is not installed${NC}"
    exit 1
fi

# Check if .env.prod exists
if [ ! -f .env.prod ]; then
    echo -e "${YELLOW}Warning: .env.prod not found. Creating from template...${NC}"
    if [ -f .env.prod.example ]; then
        cp .env.prod.example .env.prod
        echo -e "${YELLOW}Please edit .env.prod with your production values${NC}"
        exit 1
    else
        echo -e "${RED}Error: .env.prod.example not found${NC}"
        exit 1
    fi
fi

# Load environment variables
export $(grep -v '^#' .env.prod | xargs)

# Validate required environment variables
if [ -z "$POSTGRES_PASSWORD" ]; then
    echo -e "${RED}Error: POSTGRES_PASSWORD not set in .env.prod${NC}"
    exit 1
fi

# Create necessary directories
echo -e "${GREEN}Creating necessary directories...${NC}"
mkdir -p ssl/certs ssl/private

# Check SSL certificates
if [ ! -f ssl/certs/cert.pem ] || [ ! -f ssl/private/key.pem ]; then
    echo -e "${YELLOW}Warning: SSL certificates not found${NC}"
    echo -e "${YELLOW}Frontend will not be accessible via HTTPS${NC}"
    echo -e "${YELLOW}To generate self-signed certificates (for testing only):${NC}"
    echo -e "${YELLOW}  openssl req -x509 -nodes -days 365 -newkey rsa:2048 \\${NC}"
    echo -e "${YELLOW}    -keyout ssl/private/key.pem -out ssl/certs/cert.pem${NC}"
fi

# Pull latest images
echo -e "${GREEN}Pulling latest images...${NC}"
docker compose -f docker-compose.prod.yml pull

# Build services
echo -e "${GREEN}Building services...${NC}"
docker compose -f docker-compose.prod.yml build --no-cache

# Stop existing containers
echo -e "${GREEN}Stopping existing containers...${NC}"
docker compose -f docker-compose.prod.yml down

# Start services
echo -e "${GREEN}Starting services in production mode...${NC}"
docker compose -f docker-compose.prod.yml --env-file .env.prod up -d

# Wait for services to be healthy
echo -e "${GREEN}Waiting for services to be healthy...${NC}"
sleep 10

# Check service status
echo -e "${GREEN}Checking service status...${NC}"
docker compose -f docker-compose.prod.yml ps

# Show logs for debugging if needed
echo -e "${GREEN}Recent logs:${NC}"
docker compose -f docker-compose.prod.yml logs --tail=20

# Health check
echo -e "${GREEN}Performing health checks...${NC}"
if curl -f http://localhost:8080/api/health > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Backend is healthy${NC}"
else
    echo -e "${RED}✗ Backend health check failed${NC}"
fi

if curl -f http://localhost:80 > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Frontend is accessible${NC}"
else
    echo -e "${RED}✗ Frontend is not accessible${NC}"
fi

echo -e "${GREEN}Deployment complete!${NC}"
echo -e "${GREEN}Access the application at:${NC}"
echo -e "  - HTTP: http://localhost"
echo -e "  - HTTPS: https://localhost (if SSL configured)"
echo -e "  - API: http://localhost:8080"

# Show resource usage
echo -e "\n${GREEN}Resource usage:${NC}"
docker stats --no-stream

# Backup reminder
echo -e "\n${YELLOW}Remember to set up regular backups:${NC}"
echo -e "  docker exec app-postgres-prod pg_dump -U \$POSTGRES_USER \$POSTGRES_DB > backup.sql"