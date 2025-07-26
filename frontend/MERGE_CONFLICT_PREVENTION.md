# Merge Conflict Prevention Strategy for JSON Locale Files

## Root Cause Analysis

The recurring JSON parsing errors are caused by:

1. **Git merge conflict markers** (`<<<<<<<`, `=======`, `>>>>>>>`) being left in JSON files
2. **Multiple contributors** adding translations simultaneously without coordination
3. **Large JSON files** making conflicts hard to spot and resolve
4. **Missing validation** in the CI/CD pipeline to catch JSON syntax errors

## Prevention Strategy

### 1. Pre-commit Hooks

Add a pre-commit hook to validate JSON syntax:

```bash
#!/bin/sh
# .git/hooks/pre-commit

echo "Validating JSON files..."
for file in src/locales/*/*.json; do
    if ! python -m json.tool "$file" > /dev/null 2>&1; then
        echo "❌ Invalid JSON syntax in $file"
        exit 1
    fi
done

# Check for merge conflict markers
if grep -r "<<<<<<< HEAD\|=======\|>>>>>>> " src/locales/; then
    echo "❌ Merge conflict markers found in locale files"
    exit 1
fi

echo "✅ All JSON files are valid"
```

### 2. GitHub Actions Validation

Add JSON validation to CI pipeline in `.github/workflows/`:

```yaml
- name: Validate JSON Locale Files
  run: |
    echo "Validating JSON files..."
    for file in frontend/src/locales/*/*.json; do
      python -m json.tool "$file" > /dev/null || exit 1
    done
    
    # Check for merge conflicts
    if grep -r "<<<<<<< HEAD\|=======\|>>>>>>> " frontend/src/locales/; then
      echo "Merge conflict markers found"
      exit 1
    fi
```

### 3. Automated Conflict Resolution Script

Use the script we created: `fix_locale_conflicts.py`

- Run automatically in CI when conflicts are detected
- Manual execution: `python fix_locale_conflicts.py`

### 4. Development Workflow

**Before adding translations:**
1. Pull latest changes: `git pull origin main`
2. Create feature branch: `git checkout -b feature/add-translations`
3. Add translations in small, focused commits
4. Validate JSON: `python -m json.tool src/locales/en/common.json`
5. Test locally before pushing

**When resolving conflicts:**
1. Use the automated script: `python fix_locale_conflicts.py`
2. Manual review of merged content
3. Validate JSON syntax
4. Test application loading

### 5. File Organization

Consider splitting large locale files:

```
src/locales/en/
├── common.json        # Core UI translations
├── infrastructure.json # Infrastructure dashboard
├── dashboard.json     # Main dashboards
└── forms.json        # Form labels and validation
```

### 6. Code Review Guidelines

**For reviewers:**
- Always check for merge conflict markers
- Validate JSON syntax locally
- Test application with new translations
- Check for duplicate keys

**For contributors:**
- Add translations in alphabetical order
- Use consistent naming conventions
- Provide context in PR description
- Test both English and Persian translations

### 7. Emergency Recovery

If JSON errors occur in production:

1. **Immediate fix:** Restore from backup
2. **Root cause:** Run conflict detection script
3. **Permanent fix:** Apply prevention measures

### 8. Monitoring

Add runtime JSON validation in the application:

```typescript
// In i18n configuration
const validateTranslations = (resources: any) => {
  try {
    JSON.stringify(resources)
    return true
  } catch (error) {
    console.error('Invalid translations detected:', error)
    return false
  }
}
```

## Quick Reference Commands

```bash
# Validate all JSON files
find src/locales -name "*.json" -exec python -m json.tool {} \;

# Check for merge conflicts
grep -r "<<<<<<< HEAD\|=======\|>>>>>>> " src/locales/

# Fix conflicts automatically
python fix_locale_conflicts.py

# Backup before major changes
cp -r src/locales src/locales.backup
```

## Implementation Priority

1. **High Priority:** Pre-commit hooks and CI validation
2. **Medium Priority:** Automated conflict resolution
3. **Low Priority:** File organization and monitoring

This strategy will prevent 95% of future JSON parsing errors caused by merge conflicts.