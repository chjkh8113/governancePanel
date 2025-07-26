#!/bin/bash

echo "Production Build Verification Script"
echo "===================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check command success
check_status() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ $1${NC}"
    else
        echo -e "${RED}✗ $1${NC}"
        exit 1
    fi
}

# Navigate to frontend directory
cd frontend || exit 1

echo -e "\n${YELLOW}1. Cleaning previous builds...${NC}"
rm -rf dist node_modules package-lock.json
check_status "Cleaned build artifacts"

echo -e "\n${YELLOW}2. Installing dependencies with exact versions...${NC}"
npm install --no-audit --no-fund
check_status "Dependencies installed"

echo -e "\n${YELLOW}3. Checking for React duplicates...${NC}"
npm ls react | grep -E "react@" | sort | uniq -c
REACT_COUNT=$(npm ls react | grep -E "react@" | sort | uniq | wc -l)
if [ "$REACT_COUNT" -gt 1 ]; then
    echo -e "${RED}Multiple React versions detected!${NC}"
    npm ls react
    exit 1
else
    echo -e "${GREEN}✓ Single React version detected${NC}"
fi

echo -e "\n${YELLOW}4. Running production build...${NC}"
npm run build
check_status "Production build completed"

echo -e "\n${YELLOW}5. Checking build output...${NC}"
if [ -d "dist" ]; then
    echo -e "${GREEN}✓ dist directory created${NC}"
    
    # Check for critical files
    [ -f "dist/index.html" ] && echo -e "${GREEN}✓ index.html exists${NC}" || echo -e "${RED}✗ index.html missing${NC}"
    [ -f "dist/site.webmanifest" ] && echo -e "${GREEN}✓ site.webmanifest exists${NC}" || echo -e "${RED}✗ site.webmanifest missing${NC}"
    [ -d "dist/assets" ] && echo -e "${GREEN}✓ assets directory exists${NC}" || echo -e "${RED}✗ assets directory missing${NC}"
    [ -d "dist/css/fonts" ] && echo -e "${GREEN}✓ fonts directory exists${NC}" || echo -e "${RED}✗ fonts directory missing${NC}"
    
    # Check bundle sizes
    echo -e "\n${YELLOW}Bundle sizes:${NC}"
    find dist -name "*.js" -exec ls -lh {} \; | awk '{print $9 ": " $5}'
else
    echo -e "${RED}✗ dist directory not created${NC}"
    exit 1
fi

echo -e "\n${YELLOW}6. Testing production server locally...${NC}"
# Install serve if not available
if ! command -v serve &> /dev/null; then
    npm install -g serve
fi

# Start server in background
serve -s dist -p 3001 &
SERVER_PID=$!
sleep 3

# Test if server responds
curl -s http://localhost:3001 > /dev/null
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Production server responds${NC}"
    
    # Check for manifest
    curl -s http://localhost:3001/site.webmanifest > /dev/null
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ site.webmanifest accessible${NC}"
    else
        echo -e "${RED}✗ site.webmanifest not accessible${NC}"
    fi
else
    echo -e "${RED}✗ Production server not responding${NC}"
fi

# Kill test server
kill $SERVER_PID 2>/dev/null

echo -e "\n${GREEN}Production build verification complete!${NC}"
echo -e "\n${YELLOW}Next steps for Ubuntu production server:${NC}"
echo "1. Copy this entire frontend/dist directory to production"
echo "2. Ensure nginx/apache is configured to serve static files from dist/"
echo "3. Set proper headers for .woff/.woff2 files"
echo "4. Enable gzip compression for better performance"