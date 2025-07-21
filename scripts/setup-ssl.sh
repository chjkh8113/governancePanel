#!/bin/bash

# SSL Certificate Setup Script for governancepanel.cloudinative.com
# This script helps set up SSL certificates for the governance panel

set -e

DOMAIN="governancepanel.cloudinative.com"
SSL_DIR="./ssl"
CERTS_DIR="$SSL_DIR/certs"
PRIVATE_DIR="$SSL_DIR/private"

echo "🔒 SSL Certificate Setup for $DOMAIN"
echo "================================="

# Create SSL directories
mkdir -p "$CERTS_DIR" "$PRIVATE_DIR"

# Check if certificates already exist
if [[ -f "$CERTS_DIR/$DOMAIN.crt" && -f "$PRIVATE_DIR/$DOMAIN.key" ]]; then
    echo "✅ SSL certificates already exist!"
    echo "Certificate: $CERTS_DIR/$DOMAIN.crt"
    echo "Private Key: $PRIVATE_DIR/$DOMAIN.key"
    
    # Check certificate expiry
    echo ""
    echo "📅 Certificate validity:"
    openssl x509 -in "$CERTS_DIR/$DOMAIN.crt" -noout -dates
    exit 0
fi

echo ""
echo "Choose certificate setup method:"
echo "1) Let's Encrypt (Recommended for production)"
echo "2) Self-signed certificate (Development/testing)"
echo ""

read -p "Enter your choice (1 or 2): " choice

case $choice in
    1)
        echo "🌐 Setting up Let's Encrypt certificate..."
        
        # Check if certbot is installed
        if ! command -v certbot &> /dev/null; then
            echo "❌ certbot is not installed. Please install it first:"
            echo "   sudo apt update && sudo apt install certbot"
            exit 1
        fi
        
        # Check if docker-compose is running
        if docker-compose -f docker-compose.prod.yml ps | grep -q "Up"; then
            echo "🛑 Stopping Docker containers..."
            docker-compose -f docker-compose.prod.yml down
        fi
        
        echo "🔑 Generating Let's Encrypt certificate..."
        sudo certbot certonly --standalone -d "$DOMAIN"
        
        echo "📋 Copying certificates..."
        sudo cp "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" "$CERTS_DIR/$DOMAIN.crt"
        sudo cp "/etc/letsencrypt/live/$DOMAIN/privkey.pem" "$PRIVATE_DIR/$DOMAIN.key"
        
        # Fix permissions
        sudo chown $USER:$USER "$CERTS_DIR/$DOMAIN.crt" "$PRIVATE_DIR/$DOMAIN.key"
        chmod 644 "$CERTS_DIR/$DOMAIN.crt"
        chmod 600 "$PRIVATE_DIR/$DOMAIN.key"
        
        echo "✅ Let's Encrypt certificate setup complete!"
        ;;
        
    2)
        echo "🔐 Generating self-signed certificate..."
        
        openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
            -keyout "$PRIVATE_DIR/$DOMAIN.key" \
            -out "$CERTS_DIR/$DOMAIN.crt" \
            -subj "/C=US/ST=State/L=City/O=GovernancePanel/CN=$DOMAIN"
        
        # Set proper permissions
        chmod 644 "$CERTS_DIR/$DOMAIN.crt"
        chmod 600 "$PRIVATE_DIR/$DOMAIN.key"
        
        echo "✅ Self-signed certificate generated!"
        echo "⚠️  Note: Browsers will show security warnings for self-signed certificates"
        ;;
        
    *)
        echo "❌ Invalid choice. Exiting."
        exit 1
        ;;
esac

echo ""
echo "📁 Certificate files:"
echo "   Certificate: $CERTS_DIR/$DOMAIN.crt"
echo "   Private Key: $PRIVATE_DIR/$DOMAIN.key"
echo ""
echo "🚀 You can now start the production services:"
echo "   docker-compose -f docker-compose.prod.yml up -d"
echo ""
echo "🌐 Access your application at:"
echo "   https://$DOMAIN"