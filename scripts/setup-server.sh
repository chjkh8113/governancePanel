#!/bin/bash

# Server Setup Script for Full-Stack Application
# This script prepares a fresh Linux server for deployment

set -e

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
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

print_header() {
    echo -e "${BLUE}[SETUP]${NC} $1"
}

# Function to check if running as root
check_root() {
    if [[ $EUID -ne 0 ]]; then
        print_error "This script must be run as root"
        exit 1
    fi
}

# Function to detect OS
detect_os() {
    if [ -f /etc/os-release ]; then
        . /etc/os-release
        OS=$NAME
        VER=$VERSION_ID
    else
        print_error "Cannot detect operating system"
        exit 1
    fi
    print_status "Detected OS: $OS $VER"
}

# Function to update system
update_system() {
    print_header "Updating system packages..."
    
    if [[ "$OS" == *"Ubuntu"* ]] || [[ "$OS" == *"Debian"* ]]; then
        apt-get update
        apt-get upgrade -y
        apt-get install -y curl wget git unzip software-properties-common apt-transport-https ca-certificates gnupg lsb-release
    elif [[ "$OS" == *"CentOS"* ]] || [[ "$OS" == *"Red Hat"* ]] || [[ "$OS" == *"Rocky"* ]]; then
        yum update -y
        yum install -y curl wget git unzip yum-utils device-mapper-persistent-data lvm2
    else
        print_error "Unsupported operating system: $OS"
        exit 1
    fi
    
    print_status "System updated successfully"
}

# Function to install Docker
install_docker() {
    print_header "Installing Docker..."
    
    if command -v docker &> /dev/null; then
        print_warning "Docker is already installed"
        return
    fi
    
    if [[ "$OS" == *"Ubuntu"* ]] || [[ "$OS" == *"Debian"* ]]; then
        # Add Docker's official GPG key
        curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
        
        # Set up stable repository
        echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
        
        # Install Docker Engine
        apt-get update
        apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
        
    elif [[ "$OS" == *"CentOS"* ]] || [[ "$OS" == *"Red Hat"* ]] || [[ "$OS" == *"Rocky"* ]]; then
        # Add Docker repository
        yum-config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
        
        # Install Docker Engine
        yum install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
    fi
    
    # Start and enable Docker
    systemctl start docker
    systemctl enable docker
    
    print_status "Docker installed successfully"
}

# Function to install Docker Compose (standalone)
install_docker_compose() {
    print_header "Installing Docker Compose..."
    
    if command -v docker-compose &> /dev/null; then
        print_warning "Docker Compose is already installed"
        return
    fi
    
    # Install Docker Compose
    DOCKER_COMPOSE_VERSION=$(curl -s https://api.github.com/repos/docker/compose/releases/latest | grep 'tag_name' | cut -d\" -f4)
    curl -L "https://github.com/docker/compose/releases/download/${DOCKER_COMPOSE_VERSION}/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    chmod +x /usr/local/bin/docker-compose
    
    # Create symlink
    ln -sf /usr/local/bin/docker-compose /usr/bin/docker-compose
    
    print_status "Docker Compose installed successfully"
}

# Function to setup firewall
setup_firewall() {
    print_header "Setting up firewall..."
    
    if command -v ufw &> /dev/null; then
        # Ubuntu/Debian with UFW
        ufw --force enable
        ufw default deny incoming
        ufw default allow outgoing
        ufw allow ssh
        ufw allow 80/tcp
        ufw allow 443/tcp
        ufw --force enable
        print_status "UFW firewall configured"
        
    elif command -v firewall-cmd &> /dev/null; then
        # CentOS/RHEL with firewalld
        systemctl start firewalld
        systemctl enable firewalld
        firewall-cmd --permanent --add-service=ssh
        firewall-cmd --permanent --add-service=http
        firewall-cmd --permanent --add-service=https
        firewall-cmd --reload
        print_status "Firewalld configured"
        
    else
        print_warning "No supported firewall found. Please configure manually."
    fi
}

# Function to create application user
create_app_user() {
    print_header "Creating application user..."
    
    APP_USER="appuser"
    
    if id "$APP_USER" &>/dev/null; then
        print_warning "User $APP_USER already exists"
    else
        useradd -m -s /bin/bash "$APP_USER"
        usermod -aG docker "$APP_USER"
        print_status "User $APP_USER created and added to docker group"
    fi
    
    # Create application directories
    mkdir -p /opt/fullstack-app
    mkdir -p /opt/backups/fullstack-app
    chown -R "$APP_USER:$APP_USER" /opt/fullstack-app
    chown -R "$APP_USER:$APP_USER" /opt/backups/fullstack-app
    
    print_status "Application directories created"
}

# Function to setup SSL with Let's Encrypt (optional)
setup_ssl() {
    print_header "Setting up SSL certificates..."
    
    read -p "Do you want to setup SSL with Let's Encrypt? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_warning "Skipping SSL setup"
        return
    fi
    
    read -p "Enter your domain name: " DOMAIN
    if [ -z "$DOMAIN" ]; then
        print_warning "No domain provided, skipping SSL setup"
        return
    fi
    
    # Install Certbot
    if [[ "$OS" == *"Ubuntu"* ]] || [[ "$OS" == *"Debian"* ]]; then
        apt-get install -y certbot
    elif [[ "$OS" == *"CentOS"* ]] || [[ "$OS" == *"Red Hat"* ]] || [[ "$OS" == *"Rocky"* ]]; then
        yum install -y certbot
    fi
    
    # Generate certificate
    certbot certonly --standalone -d "$DOMAIN" --non-interactive --agree-tos --email admin@"$DOMAIN"
    
    # Setup auto-renewal
    (crontab -l 2>/dev/null; echo "0 12 * * * /usr/bin/certbot renew --quiet") | crontab -
    
    print_status "SSL certificates configured for $DOMAIN"
}

# Function to install monitoring tools
install_monitoring() {
    print_header "Installing monitoring tools..."
    
    # Install htop, ncdu, and other useful tools
    if [[ "$OS" == *"Ubuntu"* ]] || [[ "$OS" == *"Debian"* ]]; then
        apt-get install -y htop ncdu tree jq
    elif [[ "$OS" == *"CentOS"* ]] || [[ "$OS" == *"Red Hat"* ]] || [[ "$OS" == *"Rocky"* ]]; then
        yum install -y htop ncdu tree jq
    fi
    
    print_status "Monitoring tools installed"
}

# Function to setup log rotation
setup_log_rotation() {
    print_header "Setting up log rotation..."
    
    cat > /etc/logrotate.d/docker-containers << EOF
/var/lib/docker/containers/*/*.log {
    daily
    missingok
    rotate 7
    compress
    delaycompress
    copytruncate
    notifempty
}
EOF
    
    print_status "Log rotation configured for Docker containers"
}

# Function to optimize system for Docker
optimize_system() {
    print_header "Optimizing system for Docker..."
    
    # Increase file descriptor limits
    cat >> /etc/security/limits.conf << EOF
* soft nofile 65536
* hard nofile 65536
EOF
    
    # Configure kernel parameters
    cat >> /etc/sysctl.conf << EOF
# Docker optimizations
vm.max_map_count=262144
fs.file-max=2097152
net.core.somaxconn=65535
EOF
    
    sysctl -p
    
    print_status "System optimized for Docker"
}

# Function to create deployment scripts
create_deployment_scripts() {
    print_header "Creating deployment scripts..."
    
    # Create systemd service for auto-start
    cat > /etc/systemd/system/fullstack-app.service << EOF
[Unit]
Description=Full-Stack Application
Requires=docker.service
After=docker.service

[Service]
Type=oneshot
RemainAfterExit=yes
WorkingDirectory=/opt/fullstack-app
ExecStart=/usr/local/bin/docker-compose -f docker-compose.prod.yml up -d
ExecStop=/usr/local/bin/docker-compose -f docker-compose.prod.yml down
TimeoutStartSec=0
User=appuser

[Install]
WantedBy=multi-user.target
EOF
    
    systemctl daemon-reload
    
    print_status "Systemd service created for auto-start"
}

# Function to display summary
display_summary() {
    print_header "Setup Summary"
    echo "=================================="
    echo "✓ System updated"
    echo "✓ Docker installed"
    echo "✓ Docker Compose installed"
    echo "✓ Firewall configured"
    echo "✓ Application user created"
    echo "✓ Monitoring tools installed"
    echo "✓ Log rotation configured"
    echo "✓ System optimized"
    echo "✓ Deployment scripts created"
    echo "=================================="
    echo ""
    print_status "Server setup completed successfully!"
    echo ""
    print_warning "Next steps:"
    echo "1. Switch to appuser: sudo su - appuser"
    echo "2. Clone your repository to /opt/fullstack-app"
    echo "3. Configure environment variables"
    echo "4. Run the deployment script"
    echo ""
    print_status "Docker version: $(docker --version)"
    print_status "Docker Compose version: $(docker-compose --version)"
}

# Main setup function
main() {
    print_header "Starting server setup for Full-Stack Application..."
    
    check_root
    detect_os
    update_system
    install_docker
    install_docker_compose
    setup_firewall
    create_app_user
    setup_ssl
    install_monitoring
    setup_log_rotation
    optimize_system
    create_deployment_scripts
    display_summary
}

# Run main function
main "$@"