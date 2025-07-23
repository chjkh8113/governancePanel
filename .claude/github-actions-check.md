# GitHub Actions Check Process

## Purpose
This document outlines the process for checking GitHub Actions after every push to ensure CI/CD pipeline success.

## When to Check
- After every `git push` command
- After creating a PR
- After merging changes

## How to Check

### 1. Check Latest Workflow Run
```bash
# List recent workflow runs
gh run list --limit 5

# Check specific workflow status
gh run list --workflow="CI/CD Pipeline" --limit 1
```

### 2. For Pull Requests
```bash
# Check PR status checks
gh pr checks <PR_NUMBER>

# View PR with checks status
gh pr view <PR_NUMBER> --json statusCheckRollup
```

### 3. If Tests Fail
```bash
# View failed job logs
gh run view <RUN_ID> --log-failed

# View specific job log
gh run view <RUN_ID> --job <JOB_ID> --log
```

## Common Issues and Solutions

### Runner Not Available
**Error**: "The job was not acquired by Runner"
**Solution**: 
- Check if self-hosted runner is online: `gh api repos/{owner}/{repo}/actions/runners`
- Use self-hosted runner workflow: `ci-cd-self-hosted.yml`
- Or ensure GitHub-hosted runners are available for the repository

### Test Failures
**Error**: Specific test failures in logs
**Solution**:
1. Run tests locally first: `npm test` or `go test`
2. Check for missing dependencies
3. Verify environment variables

### Docker Compose Validation
**Error**: Docker compose configuration invalid
**Solution**:
1. Validate locally: `docker compose config`
2. Check service names match expected: frontend, backend, postgres
3. Verify Dockerfile paths are correct

## Best Practices
1. Always run tests locally before pushing
2. Check linting: `npm run lint` (frontend) 
3. Build project: `npm run build` (frontend) or `go build` (backend)
4. Monitor PR checks page on GitHub UI
5. Set up GitHub notifications for workflow failures

## Workflow Files
- Main workflow: `.github/workflows/ci-cd.yml` (uses GitHub-hosted runners)
- Self-hosted workflow: `.github/workflows/ci-cd-self-hosted.yml` (for private repos without hosted runners)