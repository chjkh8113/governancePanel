# Self-Hosted Runner Configuration

This project has been configured to use self-hosted GitHub Actions runners for CI/CD operations.

## Quick Setup Summary

1. **Prepare Linux Machine**
   - Ubuntu 20.04+ or CentOS 8+
   - Install Docker, Docker Compose, Node.js 18, Go 1.23

2. **Install Runner**
   ```bash
   mkdir actions-runner && cd actions-runner
   curl -o actions-runner-linux-x64-2.311.0.tar.gz -L https://github.com/actions/runner/releases/download/v2.311.0/actions-runner-linux-x64-2.311.0.tar.gz
   tar xzf ./actions-runner-linux-x64-2.311.0.tar.gz
   ./config.sh --url https://github.com/chjkh8113/governancePanel --token <TOKEN>
   sudo ./svc.sh install && sudo ./svc.sh start
   ```

3. **Configure Deployment Directory**
   ```bash
   sudo mkdir -p /opt/app
   sudo chown -R $USER:$USER /opt/app
   ```

## What Changed

- All workflow jobs now use `runs-on: self-hosted`
- Direct deployment to self-hosted runner (no SSH required)
- Supports both `docker-compose.prod.yml` and `docker-compose.yml`

## Workflow Jobs

1. **validate-docker-compose** - Validates Docker Compose configuration
2. **test-frontend** - Runs frontend tests and linting
3. **test-backend** - Runs backend tests with PostgreSQL
4. **build-and-push** - Builds and pushes Docker images
5. **deploy** - Deploys directly to the self-hosted runner

## Documentation

For detailed setup instructions, troubleshooting, and maintenance guide, see:
- [Complete Setup Guide](.github/SELF_HOSTED_RUNNER_SETUP.md)

## Requirements

The self-hosted runner must have:
- Docker & Docker Compose
- Node.js 18+
- Go 1.23+
- PostgreSQL client tools
- Proper permissions for `/opt/app` directory

## Getting Runner Token

To get the runner token:
1. Go to repository **Settings** → **Actions** → **Runners**
2. Click **New self-hosted runner**
3. Select **Linux** and copy the token from the configuration command