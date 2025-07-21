# Domain and HTTPS Setup Guide

This guide explains how to enable HTTPS and domain-based access for the governance panel using the domain `governancepanel.cloudinative.com`.

## 🎯 Overview

The application now supports:
- ✅ HTTPS access via `https://governancepanel.cloudinative.com`
- ✅ HTTP to HTTPS redirect for the domain
- ✅ Continued support for direct IP/localhost access
- ✅ Proper CORS configuration for domain access
- ✅ Security headers and SSL best practices

## 📋 Prerequisites

1. **Domain DNS Setup**: Ensure `governancepanel.cloudinative.com` points to your server's IP address
2. **Server Access**: SSH access to deploy and configure SSL certificates
3. **Ports Open**: Ensure ports 80 and 443 are open on your server firewall

## 🚀 Deployment Steps

### Step 1: DNS Configuration

Ensure your domain's A record points to your server:
```bash
dig governancepanel.cloudinative.com
# Should return your server's IP address
```

### Step 2: SSL Certificate Setup

Run the SSL setup script:
```bash
./scripts/setup-ssl.sh
```

Choose between:
- **Let's Encrypt** (recommended for production)
- **Self-signed certificate** (for development/testing)

### Step 3: Deploy Production Services

```bash
# Deploy with HTTPS support
docker-compose -f docker-compose.prod.yml up -d

# Check services status
docker-compose -f docker-compose.prod.yml ps
```

### Step 4: Verify Setup

Test your deployment:
```bash
# Test HTTPS access
curl -I https://governancepanel.cloudinative.com

# Test HTTP redirect
curl -I http://governancepanel.cloudinative.com

# Test API endpoint
curl https://governancepanel.cloudinative.com/api/health
```

## 🔧 Configuration Details

### Frontend Changes

1. **Vite Configuration** (`frontend/vite.config.ts`):
   - Added `governancepanel.cloudinative.com` to `allowedHosts`
   - Maintains compatibility with localhost development

2. **Nginx Configuration** (`frontend/nginx.conf`):
   - HTTP to HTTPS redirect for domain
   - SSL/TLS configuration with modern security
   - Separate server blocks for localhost and domain access

### Backend Changes

1. **CORS Configuration** (`backend/main.go`):
   - Explicit allowlist of origins including the new domain
   - Support for both HTTP and HTTPS variants
   - Maintains development localhost access

### Infrastructure Changes

1. **Docker Compose** (`docker-compose.prod.yml`):
   - Added port 443 mapping for HTTPS
   - SSL certificate volume mounts
   - Production-ready configuration

## 🔐 Security Features

- **SSL/TLS**: Modern cipher suites and protocols (TLS 1.2+)
- **Security Headers**: HSTS, XSS protection, content type sniffing prevention
- **CORS**: Restrictive origin allowlist
- **Certificate Management**: Automated renewal support for Let's Encrypt

## 🌐 Access Methods

After setup, you can access the application via:

| Method | URL | Notes |
|--------|-----|-------|
| **Primary (HTTPS)** | `https://governancepanel.cloudinative.com` | Recommended for production |
| **HTTP Redirect** | `http://governancepanel.cloudinative.com` | Redirects to HTTPS |
| **Direct IP** | `http://your-server-ip` | Still works for development |
| **Localhost** | `http://localhost` | Local development access |

## 🛠️ Troubleshooting

### Domain Not Accessible

1. **Check DNS resolution**:
   ```bash
   nslookup governancepanel.cloudinative.com
   ```

2. **Verify firewall settings**:
   ```bash
   sudo ufw status
   # Ensure ports 80 and 443 are open
   ```

3. **Check Docker containers**:
   ```bash
   docker-compose -f docker-compose.prod.yml logs frontend
   ```

### SSL Certificate Issues

1. **Check certificate validity**:
   ```bash
   openssl x509 -in ssl/certs/governancepanel.cloudinative.com.crt -noout -dates
   ```

2. **Test SSL configuration**:
   ```bash
   openssl s_client -connect governancepanel.cloudinative.com:443
   ```

3. **Regenerate certificates**:
   ```bash
   rm -rf ssl/
   ./scripts/setup-ssl.sh
   ```

### CORS Issues

If you get CORS errors:

1. Check browser developer console for specific error messages
2. Verify the Origin header in requests
3. Ensure backend allows your domain in the CORS configuration

## 🔄 Maintenance

### Certificate Renewal

For Let's Encrypt certificates, set up auto-renewal:

```bash
# Add to crontab (crontab -e)
0 12 * * * /usr/bin/certbot renew --quiet && docker-compose -f /path/to/docker-compose.prod.yml restart frontend
```

### Health Monitoring

Monitor your services:

```bash
# Check application health
curl https://governancepanel.cloudinative.com/api/health

# Check SSL certificate expiry
echo | openssl s_client -connect governancepanel.cloudinative.com:443 2>/dev/null | openssl x509 -noout -dates
```

## 📞 Support

If you encounter issues:

1. Check the logs: `docker-compose -f docker-compose.prod.yml logs`
2. Verify DNS and firewall settings
3. Test SSL configuration
4. Review nginx error logs: `docker exec app-frontend-prod cat /var/log/nginx/error.log`