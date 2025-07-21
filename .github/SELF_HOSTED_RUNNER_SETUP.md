# Self-Hosted Runner Setup Guide

This document provides comprehensive instructions for setting up and configuring self-hosted GitHub Actions runners for this project.

## Overview

The project has been configured to use self-hosted runners instead of GitHub's hosted runners. This provides several benefits:
- **Cost Control**: No usage limits for private repositories
- **Environment Control**: Custom software, configurations, and resources
- **Performance**: Potentially faster builds with dedicated hardware
- **Security**: Direct deployment without external SSH connections

## Prerequisites

### Linux Machine Requirements
- **Operating System**: Ubuntu 20.04+ or CentOS 8+ (recommended)
- **CPU**: Minimum 2 cores (4+ cores recommended)
- **RAM**: Minimum 4GB (8GB+ recommended)
- **Storage**: Minimum 50GB free space
- **Network**: Stable internet connection with access to GitHub

### Required Software
The following software must be installed on the self-hosted runner:

```bash
# Docker and Docker Compose
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Go 1.23
wget https://go.dev/dl/go1.23.linux-amd64.tar.gz
sudo tar -C /usr/local -xzf go1.23.linux-amd64.tar.gz
echo 'export PATH=$PATH:/usr/local/go/bin' >> ~/.bashrc

# Git (if not already installed)
sudo apt-get update
sudo apt-get install -y git

# PostgreSQL client tools (for testing)
sudo apt-get install -y postgresql-client
```

## Runner Installation

### Step 1: Create Runner Directory
```bash
# Create a directory for the runner
mkdir actions-runner && cd actions-runner
```

### Step 2: Download Runner Package
```bash
# Download the latest runner package
curl -o actions-runner-linux-x64-2.311.0.tar.gz -L https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-linux-x64-2.311.0.tar.gz

# Validate the hash (optional but recommended)
echo "29fc8cf2dab4c195bb147384e7e2c94cfd4d4022c793b346a6175435265aa278  actions-runner-linux-x64-2.311.0.tar.gz" | shasum -a 256 -c

# Extract the installer
tar xzf ./actions-runner-linux-x64-2.311.0.tar.gz
```

### Step 3: Configure the Runner
```bash
# Configure the runner (you'll need to get the token from GitHub)
./config.sh --url https://github.com/chjkh8113/governancePanel --token <YOUR_TOKEN>

# When prompted, configure:
# - Runner name: (e.g., "production-runner")  
# - Runner group: Default
# - Labels: self-hosted,Linux,X64 (default is fine)
# - Work folder: _work (default)
```

### Step 4: Install as Service (Recommended)
```bash
# Install the service
sudo ./svc.sh install

# Start the service
sudo ./svc.sh start

# Check status
sudo ./svc.sh status
```

## Security Configuration

### File Permissions
```bash
# Ensure proper permissions for deployment directory
sudo mkdir -p /opt/app
sudo chown -R $USER:$USER /opt/app
chmod 755 /opt/app
```

### Firewall Configuration
```bash
# Allow necessary ports (adjust based on your application)
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS
sudo ufw allow 3000/tcp  # Frontend (if needed)
sudo ufw allow 8080/tcp  # Backend (if needed)
sudo ufw --force enable
```

### Docker Security
```bash
# Add runner user to docker group
sudo usermod -aG docker $USER

# Configure Docker daemon (optional - for production)
sudo tee /etc/docker/daemon.json <<EOF
{
  "log-driver": "json-file",
  "log-opts": {
    "max-size": "10m",
    "max-file": "3"
  },
  "default-address-pools": [
    {
      "base": "172.30.0.0/16",
      "size": 24
    }
  ]
}
EOF

sudo systemctl restart docker
```

## Workflow Jobs Configuration

The following jobs are configured to run on self-hosted runners:

### 1. validate-docker-compose
- Validates Docker Compose syntax and configuration
- Ensures required services (frontend, backend, postgres) are defined

### 2. test-frontend  
- Installs Node.js dependencies
- Runs ESLint linting
- Executes frontend tests with coverage
- Uploads coverage reports to Codecov

### 3. test-backend
- Sets up Go environment
- Downloads Go modules
- Runs backend tests with PostgreSQL service
- Uploads coverage reports to Codecov

### 4. build-and-push
- Builds Docker images for frontend and backend
- Pushes images to GitHub Container Registry (ghcr.io)
- Uses Docker Buildx with layer caching

### 5. deploy
- Deploys directly to the self-hosted runner
- Uses local Docker Compose for deployment
- Supports both production and development compose files

## Environment Variables and Secrets

Ensure the following secrets are configured in GitHub repository settings:

### Required Secrets (if using external services)
- `CODECOV_TOKEN`: For coverage reporting (optional)

### Optional Secrets (for production)
- `POSTGRES_PASSWORD`: Production database password
- `JWT_SECRET`: JWT signing secret
- `APP_SECRET`: Application secret key

## Monitoring and Maintenance

### Log Locations
```bash
# Runner service logs
sudo journalctl -u actions.runner.* -f

# Runner application logs  
cd ~/actions-runner
tail -f _diag/Runner_*.log
```

### Health Checks
```bash
# Check runner status
sudo ./svc.sh status

# Check Docker
docker --version
docker compose version

# Check available disk space
df -h

# Check running containers
docker ps
```

### Maintenance Tasks
```bash
# Update runner (when new versions are available)
cd ~/actions-runner
sudo ./svc.sh stop
./config.sh remove --token <TOKEN>
# Download new version and reconfigure
sudo ./svc.sh start

# Clean up Docker resources (automated in workflow)
docker system prune -f

# Clean up old workflow runs
rm -rf ~/actions-runner/_work/_temp/*
```

## Troubleshooting

### Common Issues

#### Runner Not Connecting
1. Check network connectivity to GitHub
2. Verify runner token is still valid
3. Check firewall settings

#### Deployment Failures
1. Check Docker service status: `sudo systemctl status docker`
2. Verify user permissions for /opt/app directory
3. Check available disk space
4. Review Docker Compose logs: `docker compose logs`

#### Test Failures
1. Ensure all required software versions are installed
2. Check PostgreSQL service availability for backend tests
3. Verify Node.js and npm versions for frontend tests

### Log Collection
```bash
# Collect comprehensive logs for debugging
mkdir -p ~/runner-debug
cp ~/actions-runner/_diag/*.log ~/runner-debug/
docker compose logs > ~/runner-debug/docker-compose.log
journalctl -u docker > ~/runner-debug/docker-service.log
```

## Performance Optimization

### Docker Optimization
```bash
# Enable Docker BuildKit for faster builds
echo 'export DOCKER_BUILDKIT=1' >> ~/.bashrc

# Configure Docker for better performance
sudo tee /etc/docker/daemon.json <<EOF
{
  "storage-driver": "overlay2",
  "experimental": true,
  "features": {
    "buildkit": true
  }
}
EOF
```

### System Optimization
```bash
# Increase file watch limits for Node.js projects
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

## Security Best Practices

1. **Regular Updates**: Keep the runner software and OS updated
2. **Limited Permissions**: Run with minimal required permissions
3. **Network Isolation**: Use firewall to restrict unnecessary access
4. **Log Monitoring**: Monitor runner logs for suspicious activity
5. **Secret Management**: Use GitHub secrets for sensitive configuration
6. **Container Security**: Regularly update base images and scan for vulnerabilities

## Cost Considerations

### Benefits of Self-Hosted Runners
- **No GitHub Actions minutes consumption**
- **Predictable infrastructure costs**
- **Better resource utilization for long-running jobs**

### Cost Factors
- **Hardware/Cloud Instance**: Ongoing compute costs
- **Storage**: Docker images and build artifacts storage
- **Network**: Data transfer costs (if applicable)
- **Maintenance**: Time investment for setup and maintenance

---

*This guide should be updated as the runner configuration evolves or new requirements emerge.*