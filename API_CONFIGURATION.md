# 🔗 API Configuration Guide

This document explains how the frontend automatically connects to the backend API across different environments.

## 🚀 Dynamic Host Detection

The application now automatically detects the appropriate API endpoint without manual configuration:

### How It Works

1. **Environment Variable Override** (Highest Priority)
   - If `VITE_API_URL` is set, it will be used regardless of environment
   - Useful for custom API domains or testing specific endpoints

2. **Development Mode** (Automatic)
   - Always uses `http://localhost:8080`
   - Perfect for local development with `npm run dev`
   - Vite proxy handles `/api` routes seamlessly

3. **Production Mode** (Dynamic Detection)
   - Automatically uses the current host with port 8080
   - Example: If frontend runs on `http://130.185.123.135:3000`
   - API will be `http://130.185.123.135:8080`

## 📋 Configuration Examples

### Development Setup
```bash
# No configuration needed!
npm run dev
# ✅ API will automatically use http://localhost:8080
```

### Production Deployment
```bash
# Deploy to any server - no configuration needed!
docker-compose up -d
# ✅ API will automatically use http://{your-server-ip}:8080
```

### Custom API URL (Optional)
```bash
# .env file
VITE_API_URL=https://api.yourdomain.com

# Or in docker-compose.yml
environment:
  VITE_API_URL: https://api.yourdomain.com
```

## 🧪 Testing Different Scenarios

| Environment | Frontend URL | API URL (Auto-detected) |
|-------------|--------------|-------------------------|
| Development | `http://localhost:3000` | `http://localhost:8080` |
| Local Production | `http://localhost:3000` | `http://localhost:8080` |
| Remote HTTP | `http://130.185.123.135:3000` | `http://130.185.123.135:8080` |
| Remote HTTPS | `https://mydomain.com:3000` | `https://mydomain.com:8080` |
| Custom Override | Any | `VITE_API_URL` value |

## 🛠️ Debugging

The API configuration includes built-in debugging for development:

```javascript
// In browser console during development:
// 🔗 API Base URL detected: http://localhost:8080
// 🚀 API Request: GET /api/health
// ✅ API Response: 200 /api/health
```

To debug API configuration programmatically:
```typescript
import { apiService } from './services/api'

// Get the detected API URL
const apiUrl = apiService.getApiBaseUrl()
console.log('Current API URL:', apiUrl)
```

## 🔧 Advanced Configuration

### Docker Compose Override
```yaml
# docker-compose.override.yml
services:
  frontend:
    environment:
      VITE_API_URL: http://custom-backend:8080
```

### Nginx Reverse Proxy (Alternative Approach)
```nginx
location /api {
    proxy_pass http://backend:8080;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

## ✅ Benefits

- **Zero Configuration**: Works on any server automatically
- **Development Friendly**: Localhost works out of the box
- **Production Ready**: Deploys anywhere without changes
- **Override Capable**: Environment variables for custom setups
- **Debug Support**: Built-in logging for troubleshooting
- **Type Safe**: Full TypeScript support with proper types

## 🚨 Troubleshooting

### Issue: "Failed to connect to backend"
1. Check if backend is running on port 8080
2. Verify browser console for API URL detection logs
3. Ensure CORS is properly configured on backend
4. Test backend endpoint directly: `curl http://{host}:8080/api/health`

### Issue: Wrong API URL detected
1. Check `VITE_API_URL` environment variable
2. Verify `window.location` in browser console
3. Use `apiService.getApiBaseUrl()` to see detected URL

### Issue: Development proxy not working
1. Check `vite.config.ts` proxy configuration
2. Ensure backend is running on `localhost:8080`
3. Clear browser cache and restart dev server