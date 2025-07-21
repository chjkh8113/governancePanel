# Development Workflow Checklist

This checklist should be followed before every commit to prevent common GitHub Actions failures.

## Automated Pre-Commit Steps

Run `scripts/validate-code.sh` to automatically check:

1. **TypeScript Quality**
   - ✅ No `any` type usage
   - ✅ No redundant type annotations
   - ✅ ESLint passes
   - ✅ TypeScript compilation succeeds

2. **Test Quality** 
   - ✅ All tests pass
   - ✅ No duplicate text conflicts

3. **Code Patterns**
   - ✅ Switch case blocks properly scoped
   - ✅ React imports present when needed

## Manual Review Steps

### Before Writing Components:
- [ ] Search for similar component names/titles in codebase
- [ ] Define TypeScript interfaces before implementation
- [ ] Plan external dependency mocking strategy
- [ ] Consider error/loading/empty states

### Before Writing Tests:
- [ ] Check if text content appears in multiple components
- [ ] Use `getAllByText()` for potentially duplicate text
- [ ] Use `getByRole()` or data-testid for unique identification
- [ ] Mock external libraries (recharts, d3, etc.)
- [ ] Add necessary polyfills (ResizeObserver)

### Before Committing:
- [ ] Run validation script: `scripts/validate-code.sh`
- [ ] Check GitHub Actions requirements pass locally
- [ ] Verify no TypeScript compilation errors
- [ ] Confirm all tests pass without warnings

## Common Error Prevention Commands

```bash
# Check for any type usage
grep -r ": any" src/ --include="*.ts" --include="*.tsx"

# Find redundant type annotations
grep -rE ": (number|string|boolean) = " src/ --include="*.ts" --include="*.tsx"

# Check for duplicate text content
grep -r "Revenue Analytics\|Key Performance\|Business Dashboard" src/

# Verify React imports in test files
grep -L "import.*React" src/test/*.tsx

# Check switch statement case blocks  
grep -A 3 -B 1 "case.*:" src/ --include="*.ts" --include="*.tsx"
```

## GitHub Actions Failure Recovery

If GitHub Actions fails:

1. **Check logs** for specific error messages
2. **Identify error pattern** from our known list
3. **Apply targeted fix** based on error type
4. **Update documentation** if new pattern discovered
5. **Test locally** before pushing again

## Success Criteria

Before marking a task complete, ensure:
- ✅ Local validation passes
- ✅ GitHub Actions passes 
- ✅ No new error patterns introduced
- ✅ Documentation updated if needed

Remember: Prevention is better than fixing. Always run checks before committing!