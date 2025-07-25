# Self-Hosted Runner Testing Protocol

## 🚨 MANDATORY REQUIREMENT

**ALL CI/CD, Docker, and deployment changes MUST be tested on the self-hosted GitHub runner before being merged to main branch or deployed to production.**

## Why This Matters

The self-hosted runner environment closely matches the production Ubuntu server, helping catch issues that might not appear in other environments:

- **OS Compatibility**: Ubuntu Server environment
- **Docker Version**: Production-like Docker and Docker Compose versions  
- **Network Constraints**: Similar networking conditions to production
- **Package Dependencies**: Real-world package installation scenarios
- **Resource Limitations**: Representative hardware constraints

## Files That Require Runner Testing

### 🔴 Critical Files (MUST test on runner):
- `.github/workflows/*` - All GitHub Actions workflows
- `docker-compose.yml` - Development Docker configuration
- `docker-compose.prod.yml` - Production Docker configuration  
- `frontend/Dockerfile` - Frontend production build
- `frontend/Dockerfile.dev` - Frontend development build
- `backend/Dockerfile` - Backend Docker configuration
- `scripts/deploy-prod.sh` - Production deployment script

### 🟡 Important Files (SHOULD test on runner):
- `package.json` - Major dependency changes
- `package-lock.json` - When adding new packages
- `go.mod`/`go.sum` - Backend dependency changes
- `vite.config.ts` - Build configuration changes
- `nginx.conf` - Nginx configuration changes

## Testing Workflow

### 1. Create Test Branch
```bash
git checkout -b test/runner-validation-[feature-name]
git push origin test/runner-validation-[feature-name]
```

### 2. Monitor Runner Execution
- Check GitHub Actions tab for workflow execution
- Monitor logs for any Ubuntu-specific issues
- Verify Docker builds complete successfully
- Check for npm/package installation issues

### 3. Validate Success Criteria
- ✅ All workflow steps complete without errors
- ✅ Docker images build successfully  
- ✅ No network timeout or connectivity issues
- ✅ All tests pass in runner environment
- ✅ Build artifacts are created correctly

### 4. Document Issues (if any)
If runner tests fail:
- Document the specific error in GitHub issue
- Note any Ubuntu/environment-specific fixes needed
- Test fixes on runner before proceeding
- Update this protocol if new patterns emerge

### 5. Merge Only After Success
- Only merge to main after successful runner validation
- Include runner test results in PR description
- Reference any runner-specific fixes applied

## Common Runner-Specific Issues

Based on recent experience:

### Docker Compose Issues
- **Version field obsolescence**: Remove `version: '3.8'`
- **Service compatibility**: Ensure services work on Ubuntu Docker

### Node.js/npm Issues  
- **Version compatibility**: Use Node 20+ for newer packages
- **Network timeouts**: Configure npm retry settings
- **Syntax errors**: Use correct npm ci flags (`--include=dev`)

### Build Process Issues
- **Memory constraints**: Monitor build resource usage
- **Network connectivity**: Plan for intermittent connectivity
- **Package conflicts**: Test with clean npm install

## Emergency Bypass

**Only in critical production emergencies:**
1. Document why runner testing was skipped
2. Create follow-up issue to validate on runner
3. Include extra monitoring during deployment
4. Revert quickly if issues arise

## Runner Environment Details

- **OS**: Ubuntu Server (latest LTS)
- **Docker**: Docker CE with Docker Compose v2
- **Node.js**: Version varies, but typically LTS
- **Go**: Latest stable version
- **Network**: Standard broadband connection
- **Resources**: Representative of production server specs

## Updating This Protocol

This protocol should be updated when:
- New types of runner-specific issues are discovered
- Runner environment is upgraded/changed
- Additional files types require testing
- Process improvements are identified

Always test protocol changes on the runner themselves!