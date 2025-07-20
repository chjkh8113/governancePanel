#!/bin/bash

# Backup Script for Full-Stack Application
# This script creates comprehensive backups of the application and database

set -e

# Configuration
APP_NAME="fullstack-app"
APP_DIR="/opt/${APP_NAME}"
BACKUP_BASE_DIR="/opt/backups/${APP_NAME}"
RETENTION_DAYS=7
MAX_BACKUPS=10

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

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

# Function to create timestamp
get_timestamp() {
    date +"%Y%m%d_%H%M%S"
}

# Function to check prerequisites
check_prerequisites() {
    if [ ! -d "$APP_DIR" ]; then
        print_error "Application directory $APP_DIR not found"
        exit 1
    fi
    
    # Create backup directory if it doesn't exist
    mkdir -p "$BACKUP_BASE_DIR"
    
    # Check if Docker is running
    if ! docker info > /dev/null 2>&1; then
        print_error "Docker is not running"
        exit 1
    fi
}

# Function to backup database
backup_database() {
    local timestamp=$1
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    print_status "Backing up database..."
    
    # Check if PostgreSQL container is running
    if docker ps --format "table {{.Names}}" | grep -q "${APP_NAME}-postgres-prod"; then
        CONTAINER_NAME="${APP_NAME}-postgres-prod"
    elif docker ps --format "table {{.Names}}" | grep -q "app-postgres-prod"; then
        CONTAINER_NAME="app-postgres-prod"
    else
        print_warning "PostgreSQL container not found or not running"
        return 1
    fi
    
    # Create database backup
    docker exec "$CONTAINER_NAME" pg_dump -U user -d appdb > "$backup_dir/database.sql"
    
    # Compress the backup
    gzip "$backup_dir/database.sql"
    
    print_status "Database backup completed: $backup_dir/database.sql.gz"
}

# Function to backup application files
backup_application() {
    local timestamp=$1
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    print_status "Backing up application files..."
    
    cd "$APP_DIR"
    
    # Create application backup (excluding unnecessary files)
    tar --exclude='node_modules' \
        --exclude='.git' \
        --exclude='dist' \
        --exclude='build' \
        --exclude='coverage' \
        --exclude='*.log' \
        -czf "$backup_dir/application.tar.gz" .
    
    print_status "Application backup completed: $backup_dir/application.tar.gz"
}

# Function to backup Docker volumes
backup_volumes() {
    local timestamp=$1
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    print_status "Backing up Docker volumes..."
    
    # List all volumes related to the application
    VOLUMES=$(docker volume ls --filter name="${APP_NAME}" -q)
    
    if [ -z "$VOLUMES" ]; then
        print_warning "No application volumes found"
        return
    fi
    
    for volume in $VOLUMES; do
        print_status "Backing up volume: $volume"
        docker run --rm -v "$volume":/data -v "$backup_dir":/backup alpine tar czf "/backup/${volume}.tar.gz" -C /data .
    done
    
    print_status "Volume backups completed"
}

# Function to backup environment files
backup_environment() {
    local timestamp=$1
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    print_status "Backing up environment configuration..."
    
    cd "$APP_DIR"
    
    # Backup environment files
    if [ -f ".env.production" ]; then
        cp ".env.production" "$backup_dir/env.production"
    fi
    
    if [ -f "docker-compose.prod.yml" ]; then
        cp "docker-compose.prod.yml" "$backup_dir/docker-compose.prod.yml"
    fi
    
    # Backup any SSL certificates
    if [ -d "/etc/letsencrypt" ]; then
        tar -czf "$backup_dir/ssl-certificates.tar.gz" -C /etc/letsencrypt .
    fi
    
    print_status "Environment backup completed"
}

# Function to create backup manifest
create_manifest() {
    local timestamp=$1
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    print_status "Creating backup manifest..."
    
    cat > "$backup_dir/MANIFEST.txt" << EOF
Backup Information
==================
Application: $APP_NAME
Timestamp: $timestamp
Date: $(date)
Hostname: $(hostname)
Backup Directory: $backup_dir

Files Included:
EOF
    
    # List all files in backup with sizes
    find "$backup_dir" -type f -exec ls -lh {} \; | awk '{print $9 " - " $5}' >> "$backup_dir/MANIFEST.txt"
    
    # Add system information
    cat >> "$backup_dir/MANIFEST.txt" << EOF

System Information:
==================
Docker Version: $(docker --version)
Docker Compose Version: $(docker-compose --version)
OS: $(uname -a)
Disk Usage: $(df -h /)
EOF
    
    print_status "Manifest created: $backup_dir/MANIFEST.txt"
}

# Function to verify backup integrity
verify_backup() {
    local timestamp=$1
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    print_status "Verifying backup integrity..."
    
    # Check if database backup exists and is valid
    if [ -f "$backup_dir/database.sql.gz" ]; then
        if ! gzip -t "$backup_dir/database.sql.gz"; then
            print_error "Database backup is corrupted"
            return 1
        fi
    fi
    
    # Check if application backup exists and is valid
    if [ -f "$backup_dir/application.tar.gz" ]; then
        if ! tar -tzf "$backup_dir/application.tar.gz" > /dev/null; then
            print_error "Application backup is corrupted"
            return 1
        fi
    fi
    
    # Check backup size (should be more than 1MB)
    BACKUP_SIZE=$(du -sm "$backup_dir" | cut -f1)
    if [ "$BACKUP_SIZE" -lt 1 ]; then
        print_warning "Backup size seems too small: ${BACKUP_SIZE}MB"
    fi
    
    print_status "Backup verification completed successfully"
}

# Function to cleanup old backups
cleanup_old_backups() {
    print_status "Cleaning up old backups..."
    
    # Remove backups older than retention period
    find "$BACKUP_BASE_DIR" -maxdepth 1 -type d -mtime +$RETENTION_DAYS -exec rm -rf {} \;
    
    # Keep only the latest N backups
    BACKUP_COUNT=$(find "$BACKUP_BASE_DIR" -maxdepth 1 -type d | wc -l)
    if [ "$BACKUP_COUNT" -gt "$MAX_BACKUPS" ]; then
        EXCESS=$(($BACKUP_COUNT - $MAX_BACKUPS))
        find "$BACKUP_BASE_DIR" -maxdepth 1 -type d | sort | head -n $EXCESS | xargs rm -rf
        print_status "Removed $EXCESS old backups"
    fi
    
    print_status "Cleanup completed"
}

# Function to upload backup to remote location (optional)
upload_backup() {
    local timestamp=$1
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    # Check if remote backup configuration exists
    if [ ! -f "/etc/backup-config" ]; then
        print_warning "Remote backup not configured. Skipping upload."
        return
    fi
    
    source /etc/backup-config
    
    if [ -n "$REMOTE_HOST" ] && [ -n "$REMOTE_PATH" ]; then
        print_status "Uploading backup to remote location..."
        
        # Create compressed archive of entire backup
        tar -czf "${backup_dir}.tar.gz" -C "$BACKUP_BASE_DIR" "$timestamp"
        
        # Upload using rsync or scp
        if command -v rsync &> /dev/null; then
            rsync -avz "${backup_dir}.tar.gz" "$REMOTE_HOST:$REMOTE_PATH/"
        else
            scp "${backup_dir}.tar.gz" "$REMOTE_HOST:$REMOTE_PATH/"
        fi
        
        # Remove local compressed archive
        rm "${backup_dir}.tar.gz"
        
        print_status "Backup uploaded successfully"
    fi
}

# Function to send notification
send_notification() {
    local status=$1
    local timestamp=$2
    
    if [ -f "/etc/notification-config" ]; then
        source /etc/notification-config
        
        if [ -n "$WEBHOOK_URL" ]; then
            MESSAGE="Backup $status for $APP_NAME at $(date)"
            curl -X POST -H 'Content-type: application/json' \
                --data "{\"text\":\"$MESSAGE\"}" \
                "$WEBHOOK_URL" > /dev/null 2>&1 || true
        fi
    fi
}

# Function to restore from backup
restore_backup() {
    local restore_timestamp=$1
    
    if [ -z "$restore_timestamp" ]; then
        print_error "Please specify backup timestamp to restore"
        echo "Available backups:"
        ls -la "$BACKUP_BASE_DIR"
        exit 1
    fi
    
    local restore_dir="$BACKUP_BASE_DIR/$restore_timestamp"
    
    if [ ! -d "$restore_dir" ]; then
        print_error "Backup directory not found: $restore_dir"
        exit 1
    fi
    
    print_warning "This will restore from backup and overwrite current data!"
    read -p "Are you sure? (yes/no): " -r
    if [[ ! $REPLY == "yes" ]]; then
        print_status "Restore cancelled"
        exit 0
    fi
    
    print_status "Restoring from backup: $restore_timestamp"
    
    # Stop application
    cd "$APP_DIR"
    docker-compose -f docker-compose.prod.yml down
    
    # Restore database
    if [ -f "$restore_dir/database.sql.gz" ]; then
        print_status "Restoring database..."
        docker-compose -f docker-compose.prod.yml up -d postgres
        sleep 10
        zcat "$restore_dir/database.sql.gz" | docker exec -i app-postgres-prod psql -U user -d appdb
    fi
    
    # Restore application files
    if [ -f "$restore_dir/application.tar.gz" ]; then
        print_status "Restoring application files..."
        tar -xzf "$restore_dir/application.tar.gz" -C "$APP_DIR"
    fi
    
    # Start application
    docker-compose -f docker-compose.prod.yml up -d
    
    print_status "Restore completed successfully"
}

# Main backup function
main() {
    local timestamp=$(get_timestamp)
    local backup_dir="$BACKUP_BASE_DIR/$timestamp"
    
    print_status "Starting backup process..."
    print_status "Backup timestamp: $timestamp"
    
    check_prerequisites
    
    # Create backup directory
    mkdir -p "$backup_dir"
    
    # Perform backups
    backup_database "$timestamp" || print_warning "Database backup failed"
    backup_application "$timestamp"
    backup_volumes "$timestamp"
    backup_environment "$timestamp"
    create_manifest "$timestamp"
    verify_backup "$timestamp"
    
    # Calculate backup size
    BACKUP_SIZE=$(du -sh "$backup_dir" | cut -f1)
    print_status "Backup completed successfully"
    print_status "Backup size: $BACKUP_SIZE"
    print_status "Backup location: $backup_dir"
    
    # Optional operations
    upload_backup "$timestamp"
    cleanup_old_backups
    send_notification "completed" "$timestamp"
}

# Script usage
case "${1:-backup}" in
    "backup")
        main
        ;;
    "restore")
        restore_backup "$2"
        ;;
    "list")
        print_status "Available backups:"
        ls -la "$BACKUP_BASE_DIR"
        ;;
    "cleanup")
        cleanup_old_backups
        ;;
    *)
        echo "Usage: $0 {backup|restore|list|cleanup}"
        echo "  backup           - Create a new backup (default)"
        echo "  restore <timestamp> - Restore from backup"
        echo "  list             - List available backups"
        echo "  cleanup          - Clean up old backups"
        exit 1
        ;;
esac