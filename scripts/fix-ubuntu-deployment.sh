#!/bin/bash

echo "Ubuntu Production Deployment Fix Script"
echo "======================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# First, ensure we're in a valid directory
echo -e "${YELLOW}1. Checking current directory...${NC}"
pwd || {
    echo -e "${RED}Current directory is invalid. Moving to home directory.${NC}"
    cd ~
}

# Navigate to project directory
echo -e "${YELLOW}2. Navigating to project directory...${NC}"
cd ~/governancePanel || {
    echo -e "${RED}Project directory not found!${NC}"
    echo "Please clone the repository first:"
    echo "git clone https://github.com/chjkh8113/governancePanel.git"
    exit 1
}

# Check if we're on the fix branch
echo -e "${YELLOW}3. Checking git branch...${NC}"
CURRENT_BRANCH=$(git branch --show-current)
echo "Current branch: $CURRENT_BRANCH"

if [ "$CURRENT_BRANCH" != "fix/typescript-build-errors" ]; then
    echo -e "${YELLOW}Switching to fix branch...${NC}"
    git fetch origin
    git checkout fix/typescript-build-errors
    git pull origin fix/typescript-build-errors
fi

# Use Docker instead of local npm
echo -e "${YELLOW}4. Using Docker for deployment (recommended)...${NC}"
echo "Stopping any existing containers..."
docker compose -f docker-compose.prod.yml down || docker-compose -f docker-compose.prod.yml down

echo -e "${YELLOW}5. Building frontend with Docker...${NC}"
docker compose -f docker-compose.prod.yml build --no-cache frontend || {
    echo -e "${RED}Docker compose v2 not found, trying v1...${NC}"
    docker-compose -f docker-compose.prod.yml build --no-cache frontend
}

echo -e "${YELLOW}6. Starting services...${NC}"
docker compose -f docker-compose.prod.yml up -d || docker-compose -f docker-compose.prod.yml up -d

echo -e "${YELLOW}7. Waiting for services to start...${NC}"
sleep 10

echo -e "${YELLOW}8. Checking service status...${NC}"
docker compose -f docker-compose.prod.yml ps || docker-compose -f docker-compose.prod.yml ps

echo -e "${YELLOW}9. Testing endpoints...${NC}"
echo "Testing main page..."
curl -s -o /dev/null -w "%{http_code}" http://localhost:80 && echo -e " ${GREEN}✓ Main page accessible${NC}" || echo -e " ${RED}✗ Main page not accessible${NC}"

echo "Testing webmanifest..."
curl -s -o /dev/null -w "%{http_code}" http://localhost:80/site.webmanifest && echo -e " ${GREEN}✓ Webmanifest accessible${NC}" || echo -e " ${RED}✗ Webmanifest not accessible${NC}"

echo -e "\n${GREEN}Deployment complete!${NC}"
echo -e "${YELLOW}View logs with:${NC} docker compose -f docker-compose.prod.yml logs -f frontend"

# Alternative: If you MUST use local Node.js
echo -e "\n${YELLOW}Alternative: Local Node.js setup (not recommended)${NC}"
echo "If you need to run locally without Docker:"
echo "1. Install Node.js 20:"
echo "   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -"
echo "   sudo apt-get install -y nodejs"
echo "2. Clean install:"
echo "   cd ~/governancePanel/frontend"
echo "   rm -rf node_modules package-lock.json"
echo "   npm install"
echo "3. Run development:"
echo "   npm run dev"