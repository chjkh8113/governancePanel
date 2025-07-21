# SSL Certificate Setup for governancepanel.cloudinative.com

This directory contains SSL certificates for HTTPS access to the governance panel.

## Directory Structure

```
ssl/
├── certs/
│   └── governancepanel.cloudinative.com.crt
├── private/
│   └── governancepanel.cloudinative.com.key
└── README.md
```

## Certificate Setup Options

### Option 1: Let's Encrypt (Recommended for Production)

1. Install certbot on your server:
   ```bash
   sudo apt update
   sudo apt install certbot
   ```

2. Stop the nginx container temporarily:
   ```bash
   docker-compose -f docker-compose.prod.yml down
   ```

3. Generate certificate:
   ```bash
   sudo certbot certonly --standalone -d governancepanel.cloudinative.com
   ```

4. Copy certificates to project directory:
   ```bash
   sudo cp /etc/letsencrypt/live/governancepanel.cloudinative.com/fullchain.pem ./ssl/certs/governancepanel.cloudinative.com.crt
   sudo cp /etc/letsencrypt/live/governancepanel.cloudinative.com/privkey.pem ./ssl/private/governancepanel.cloudinative.com.key
   sudo chown $USER:$USER ./ssl/certs/* ./ssl/private/*
   ```

5. Start the services:
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

### Option 2: Self-Signed Certificate (Development/Testing)

1. Generate self-signed certificate:
   ```bash
   openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
     -keyout ./ssl/private/governancepanel.cloudinative.com.key \
     -out ./ssl/certs/governancepanel.cloudinative.com.crt \
     -subj "/C=US/ST=State/L=City/O=Organization/CN=governancepanel.cloudinative.com"
   ```

### Certificate Renewal

For Let's Encrypt certificates, set up auto-renewal:

```bash
# Add to crontab
0 12 * * * /usr/bin/certbot renew --quiet && docker-compose -f /path/to/docker-compose.prod.yml restart frontend
```

## Security Notes

- Keep private keys secure (never commit them to version control)
- Ensure proper file permissions (600 for private keys, 644 for certificates)
- Monitor certificate expiration dates
- Use strong SSL/TLS configuration in nginx