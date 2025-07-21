#!/bin/bash

# Code Quality Validation Script
# Run this before committing to catch common issues

set -e

echo "🔍 Running code quality checks..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅ $2${NC}"
    else
        echo -e "${RED}❌ $2${NC}"
        exit 1
    fi
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Change to frontend directory
cd frontend

echo "1. Checking for 'any' type usage..."
if grep -r ": any" src/ --include="*.ts" --include="*.tsx" > /dev/null 2>&1; then
    print_warning "Found 'any' type usage - please use proper types:"
    grep -r ": any" src/ --include="*.ts" --include="*.tsx" -n
    exit 1
else
    print_status 0 "No 'any' type usage found"
fi

echo "2. Checking for redundant type annotations..."
if grep -rE ": (number|string|boolean) = (true|false|\d|'|\"|[\[])" src/ --include="*.ts" --include="*.tsx" > /dev/null 2>&1; then
    print_warning "Found redundant type annotations:"
    grep -rE ": (number|string|boolean) = (true|false|\d|'|\"|[\[])" src/ --include="*.ts" --include="*.tsx" -n
    echo "Consider removing explicit types where TypeScript can infer them."
fi

echo "3. Running ESLint..."
if npm run lint > /dev/null 2>&1; then
    print_status 0 "ESLint passed"
else
    print_status 1 "ESLint failed - check output above"
fi

echo "4. Running TypeScript compilation..."
if npm run build > /dev/null 2>&1; then
    print_status 0 "TypeScript compilation passed"
else
    print_status 1 "TypeScript compilation failed"
fi

echo "5. Checking for duplicate text content across components..."
if grep -r "Revenue Analytics\|Key Performance\|Business Dashboard" src/components/ src/pages/ > /dev/null 2>&1; then
    print_warning "Found potential duplicate text content:"
    grep -r "Revenue Analytics\|Key Performance\|Business Dashboard" src/components/ src/pages/ -n
    echo "Consider using more specific or unique text content to avoid test conflicts."
fi

echo "6. Checking for Fast Refresh ESLint violations..."
if find src/contexts/ -name "*.tsx" -exec grep -l "export.*use" {} \; | grep -q .; then
    print_warning "Found context files exporting hooks - violates Fast Refresh:"
    find src/contexts/ -name "*.tsx" -exec grep -l "export.*use" {} \;
    echo "Move hooks to separate files in src/hooks/ directory."
else
    print_status 0 "No Fast Refresh violations found"
fi

echo "7. Checking for hardcoded directional values..."
if grep -r "dir=\"ltr\"\|dir=\"rtl\"" src/ --include="*.tsx" --include="*.ts" > /dev/null 2>&1; then
    print_warning "Found hardcoded directional values:"
    grep -r "dir=\"ltr\"\|dir=\"rtl\"" src/ --include="*.tsx" --include="*.ts" -n
    echo "Use useDirection() hook and dynamic classes instead."
else
    print_status 0 "No hardcoded directional values found"
fi

echo "8. Running tests..."
if npm test -- --run > /dev/null 2>&1; then
    print_status 0 "All tests passed"
else
    print_status 1 "Tests failed"
fi

echo -e "\n${GREEN}🎉 All validation checks passed!${NC}"
echo "Code is ready for commit."