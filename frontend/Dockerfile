FROM node:20-alpine AS builder

WORKDIR /app

# Set NODE_ENV to production for proper dependency handling
ENV NODE_ENV=production

COPY package*.json ./

# Configure npm for better network handling and install dependencies
RUN npm config set fetch-retry-mintimeout 20000 && \
    npm config set fetch-retry-maxtimeout 120000 && \
    npm config set fetch-retries 3 && \
    npm ci --include=dev --no-audit --no-fund

COPY . .
# Build the application
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]