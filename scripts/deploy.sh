#!/bin/bash

# Production Deployment Script for Full-Stack Application
# This script deploys the application to a Linux server

set -e

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="fullstack-app"
APP_DIR="/opt/${APP_NAME}"
DOCKER_COMPOSE_FILE="docker-compose.prod.yml"
BACKUP_DIR="/opt/backups/${APP_NAME}"

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if running as root
check_root() {
    if [[ $EUID -eq 0 ]]; then
        print_error "This script should not be run as root"
        exit 1
    fi
}

# Function to check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check if Docker is installed
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi
    
    # Check if Docker Compose is installed
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    # Check if Git is installed
    if ! command -v git &> /dev/null; then
        print_error "Git is not installed. Please install Git first."
        exit 1
    fi
    
    print_status "All prerequisites met."
}

# Function to create backup
create_backup() {
    print_status "Creating backup..."
    
    if [ -d "$APP_DIR" ]; then
        TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
        mkdir -p "$BACKUP_DIR"
        
        # Backup database
        if docker ps | grep -q "${APP_NAME}-postgres-prod"; then
            print_status "Backing up database..."
            docker exec "${APP_NAME}-postgres-prod" pg_dump -U user appdb > "$BACKUP_DIR/db_backup_$TIMESTAMP.sql"
        fi
        
        # Backup docker-compose and environment files
        cp "$APP_DIR/.env.production" "$BACKUP_DIR/env_backup_$TIMESTAMP" 2>/dev/null || true
        cp "$APP_DIR/$DOCKER_COMPOSE_FILE" "$BACKUP_DIR/compose_backup_$TIMESTAMP.yml" 2>/dev/null || true
        
        print_status "Backup created in $BACKUP_DIR"
    else
        print_warning "No existing installation found. Skipping backup."
    fi
}

# Function to setup environment
setup_environment() {
    print_status "Setting up environment..."
    
    # Create app directory if it doesn't exist
    sudo mkdir -p "$APP_DIR"
    sudo chown $(whoami):$(whoami) "$APP_DIR"
    
    # Clone or update repository
    if [ -d "$APP_DIR/.git" ]; then
        print_status "Updating existing repository..."
        cd "$APP_DIR"
        git fetch origin
        git reset --hard origin/main
    else
        print_status "Cloning repository..."
        git clone https://github.com/yourusername/your-repo.git "$APP_DIR"
        cd "$APP_DIR"
    fi
    
    # Create .env.production if it doesn't exist
    if [ ! -f ".env.production" ]; then
        print_status "Creating production environment file..."
        cat > .env.production << EOF
# Database Configuration
POSTGRES_DB=appdb
POSTGRES_USER=user
POSTGRES_PASSWORD=$(openssl rand -base64 32)

# Application Configuration
GIN_MODE=release
PORT=8080

# Add other environment variables as needed
EOF
        print_warning "Please review and update .env.production with your production settings."
    fi
}

# Function to deploy application
deploy_application() {
    print_status "Deploying application..."
    
    cd "$APP_DIR"
    
    # Stop existing containers
    if [ -f "$DOCKER_COMPOSE_FILE" ]; then
        print_status "Stopping existing containers..."
        docker-compose -f "$DOCKER_COMPOSE_FILE" down || true
    fi
    
    # Pull latest images (if using registry)
    # docker-compose -f "$DOCKER_COMPOSE_FILE" pull
    
    # Build and start containers
    print_status "Building and starting containers..."
    docker-compose -f "$DOCKER_COMPOSE_FILE" up -d --build
    
    # Wait for services to be ready
    print_status "Waiting for services to start..."
    sleep 30
    
    # Check if services are running
    if docker-compose -f "$DOCKER_COMPOSE_FILE" ps | grep -q "Up"; then
        print_status "Services are running successfully!"
    else
        print_error "Some services failed to start. Check logs with: docker-compose -f $DOCKER_COMPOSE_FILE logs"
        exit 1
    fi
}

# Function to run health checks
health_check() {
    print_status "Running health checks..."
    
    # Check backend health
    if curl -f -s http://localhost:8080/api/health > /dev/null; then
        print_error "Backend health check failed"
        return 1
    fi
    
    # Check frontend
    if curl -f -s http://localhost > /dev/null; then
        print_error "Frontend health check failed"
        return 1
    fi
    
    print_status "All health checks passed!"
    return 0
}

# Function to cleanup old images and containers
cleanup() {
    print_status "Cleaning up old Docker images and containers..."
    docker system prune -f
    docker image prune -f
    print_status "Cleanup completed."
}

# Function to show status
show_status() {
    print_status "Application Status:"
    cd "$APP_DIR"
    docker-compose -f "$DOCKER_COMPOSE_FILE" ps
    
    print_status "Logs (last 20 lines):"
    docker-compose -f "$DOCKER_COMPOSE_FILE" logs --tail=20
}

# Main deployment function
main() {
    print_status "Starting deployment of $APP_NAME..."
    
    check_root
    check_prerequisites
    create_backup
    setup_environment
    deploy_application
    
    # Run health checks with retry
    for i in {1..3}; do
        if health_check; then
            break
        fi
        if [ $i -eq 3 ]; then
            print_error "Health checks failed after 3 attempts"
            exit 1
        fi
        print_warning "Health check failed, retrying in 10 seconds..."
        sleep 10
    done
    
    cleanup
    show_status
    
    print_status "Deployment completed successfully!"
    print_status "Frontend: http://your-server-ip"
    print_status "Backend API: http://your-server-ip/api"
}

# Script options
case "${1:-deploy}" in
    "deploy")
        main
        ;;
    "status")
        show_status
        ;;
    "backup")
        create_backup
        ;;
    "cleanup")
        cleanup
        ;;
    "health")
        health_check
        ;;
    *)
        echo "Usage: $0 {deploy|status|backup|cleanup|health}"
        echo "  deploy  - Deploy the application (default)"
        echo "  status  - Show application status"
        echo "  backup  - Create backup only"
        echo "  cleanup - Cleanup Docker images and containers"
        echo "  health  - Run health checks"
        exit 1
        ;;
esac