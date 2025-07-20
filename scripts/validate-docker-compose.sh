#!/bin/bash
# Docker Compose Validation Script
# This script validates the Docker Compose configuration and provides detailed feedback

set -e  # Exit on any error

echo "🔍 Docker Compose Configuration Validator"
echo "========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    local color=$1
    local message=$2
    echo -e "${color}${message}${NC}"
}

# Function to check if docker compose is available
check_docker_compose() {
    print_status $BLUE "📋 Checking Docker Compose availability..."
    
    if command -v "docker" &> /dev/null; then
        if docker compose version &> /dev/null; then
            DOCKER_COMPOSE_CMD="docker compose"
            print_status $GREEN "✅ Docker Compose (v2) found"
        elif docker-compose version &> /dev/null; then
            DOCKER_COMPOSE_CMD="docker-compose"
            print_status $YELLOW "⚠️  Docker Compose (v1) found - consider upgrading to v2"
        else
            print_status $RED "❌ Docker Compose not available"
            exit 1
        fi
    else
        print_status $RED "❌ Docker not found"
        exit 1
    fi
}

# Function to validate YAML syntax
validate_yaml_syntax() {
    print_status $BLUE "📝 Validating YAML syntax..."
    
    # Check if docker-compose.yml exists
    if [ ! -f "docker-compose.yml" ]; then
        print_status $RED "❌ docker-compose.yml not found"
        exit 1
    fi
    
    # Validate using docker compose config
    if $DOCKER_COMPOSE_CMD config > /dev/null 2>&1; then
        print_status $GREEN "✅ YAML syntax is valid"
    else
        print_status $RED "❌ YAML syntax validation failed:"
        $DOCKER_COMPOSE_CMD config
        exit 1
    fi
}

# Function to check services configuration
validate_services() {
    print_status $BLUE "🔧 Validating services configuration..."
    
    # Get list of services
    services=$($DOCKER_COMPOSE_CMD config --services)
    print_status $GREEN "✅ Found services: $(echo $services | tr '\n' ' ')"
    
    # Check for required services
    required_services=("frontend" "backend" "postgres")
    for service in "${required_services[@]}"; do
        if echo "$services" | grep -q "^${service}$"; then
            print_status $GREEN "✅ Required service '$service' found"
        else
            print_status $RED "❌ Required service '$service' missing"
            exit 1
        fi
    done
}

# Function to validate environment variables
validate_environment() {
    print_status $BLUE "🌍 Validating environment variables..."
    
    # Check frontend environment
    frontend_env=$($DOCKER_COMPOSE_CMD config | grep -A 10 "services:" | grep -A 5 "frontend:" | grep -A 3 "environment:")
    
    if echo "$frontend_env" | grep -q "environment:"; then
        print_status $GREEN "✅ Frontend environment section properly configured"
    else
        print_status $YELLOW "⚠️  Frontend environment section not found (using defaults)"
    fi
    
    # Check backend environment  
    backend_env=$($DOCKER_COMPOSE_CMD config | grep -A 10 "services:" | grep -A 5 "backend:" | grep -A 3 "environment:")
    
    if echo "$backend_env" | grep -q "DATABASE_URL"; then
        print_status $GREEN "✅ Backend DATABASE_URL configured"
    else
        print_status $RED "❌ Backend DATABASE_URL missing"
        exit 1
    fi
}

# Function to check port conflicts
validate_ports() {
    print_status $BLUE "🚪 Validating port configurations..."
    
    # Extract ports from config
    ports=$($DOCKER_COMPOSE_CMD config | grep -E '^\s+- "[0-9]+:[0-9]+"' | sed 's/.*"\([0-9]*\):.*/\1/' | sort)
    
    # Check for duplicates
    duplicates=$(echo "$ports" | uniq -d)
    
    if [ -z "$duplicates" ]; then
        print_status $GREEN "✅ No port conflicts found"
        print_status $GREEN "📍 Ports in use: $(echo $ports | tr '\n' ' ')"
    else
        print_status $RED "❌ Port conflicts detected: $duplicates"
        exit 1
    fi
}

# Function to validate volumes
validate_volumes() {
    print_status $BLUE "💾 Validating volume configurations..."
    
    # Check if required volumes exist
    config_output=$($DOCKER_COMPOSE_CMD config)
    
    if echo "$config_output" | grep -q "postgres_data"; then
        print_status $GREEN "✅ Database volume 'postgres_data' configured"
    else
        print_status $RED "❌ Database volume 'postgres_data' missing"
        exit 1
    fi
}

# Function to show configuration summary
show_configuration_summary() {
    print_status $BLUE "📊 Configuration Summary"
    echo "========================"
    
    print_status $YELLOW "Services Configuration:"
    $DOCKER_COMPOSE_CMD config --services | sed 's/^/  - /'
    
    echo ""
    print_status $YELLOW "Ports Mapping:"
    $DOCKER_COMPOSE_CMD config | grep -E '^\s+- "[0-9]+:[0-9]+"' | sed 's/^/  /' | sort
    
    echo ""
    print_status $YELLOW "Environment Variables:"
    $DOCKER_COMPOSE_CMD config | grep -A 1 "environment:" | grep -v "environment:" | sed 's/^/  /'
}

# Main execution
main() {
    echo ""
    check_docker_compose
    echo ""
    validate_yaml_syntax
    echo ""
    validate_services
    echo ""
    validate_environment
    echo ""
    validate_ports
    echo ""
    validate_volumes
    echo ""
    show_configuration_summary
    echo ""
    print_status $GREEN "🎉 All validations passed! Docker Compose configuration is valid."
    echo ""
}

# Run main function
main "$@"