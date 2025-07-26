# CDN Fix Instructions

## The Issue
When accessing the site through CDN, you get "Cannot read properties of null (reading 'useContext')" error. This is caused by:
1. CDN caching old JavaScript files
2. React being loaded in wrong order
3. Mismatched chunk files

## Quick Fix (Do This First)

### 1. Purge CDN Cache
Purge/invalidate all cached files in your CDN, especially:
- `*.js` files
- `*.chunk.js` files  
- `index.html`
- All files under `/assets/`

### 2. Deploy Updated Build
```bash
cd ~/governancePanel
git pull

# Rebuild with CDN fixes
docker compose -f docker-compose.prod.yml build --no-cache frontend
docker compose -f docker-compose.prod.yml up -d frontend
```

### 3. Configure CDN
Make sure your CDN:
- Does NOT cache `index.html` 
- Respects Cache-Control headers
- Passes through these headers: `Vary`, `Cache-Control`, `Pragma`

## What Changed

1. **Added CDN compatibility fix** in `src/config/cdn-fix.ts`
2. **Updated nginx.conf** to:
   - Prevent index.html caching
   - Add shorter cache times for JS files (1 hour instead of 1 year)
   - Add CORS headers for assets
3. **Updated vite.config.ts** to:
   - Use consistent chunk naming
   - Generate source maps
   - Inline small assets

## CDN Configuration Tips

### CloudFlare
```
Page Rules:
- URL: /*
- Cache Level: Standard
- Edge Cache TTL: Respect Existing Headers
```

### AWS CloudFront
```
Behaviors:
- Path Pattern: /index.html
- Cache Based on: None
- TTL: 0

- Path Pattern: *.js
- Cache Based on: All
- TTL: 3600
```

### Akamai
```
Match: /index.html
Action: No Store

Match: /*.js
Action: Cache with TTL 1h
```

## Testing

1. After purging CDN, test in incognito/private mode
2. Check browser console for errors
3. Verify in Network tab that:
   - index.html has `Cache-Control: no-cache`
   - JS files have reasonable cache times
   - All chunks load successfully

## If Issues Persist

1. **Check chunk loading order**:
   ```javascript
   // In browser console
   console.log(window.React); // Should not be null
   ```

2. **Force refresh without CDN**:
   - Access site directly via IP
   - Compare loaded files between CDN and direct access

3. **Enable CDN debug headers** to see:
   - Cache status (HIT/MISS)
   - Age of cached content
   - Origin response headers