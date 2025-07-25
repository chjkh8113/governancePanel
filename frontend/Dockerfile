FROM node:18-alpine AS builder

WORKDIR /app

# Set NODE_ENV to production for proper dependency handling
ENV NODE_ENV=production

COPY package*.json ./
# Install all dependencies including devDependencies for build
RUN npm ci --include=dev

COPY . .
# Build the application
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]