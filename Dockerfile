
# Use official Node base image
FROM node:22.14-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json & package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of project files
COPY . .

# Build the project
RUN npm run build

# --- Production Stage using nginx ---
FROM nginx:alpine

# Clean default html and default Nginx config
# RUN rm -rf /usr/share/nginx/html/*
# RUN rm -rf /etc/nginx/nginx.conf

# Copy build output to nginx html
COPY --from=builder /app/dist /usr/share/nginx/html
# RUN chmod -R 777 /usr/share/nginx/html
# RUN mkdir -p /var/log/nginx && chmod -R 777 /var/log/nginx

# Copy default nginx config
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]