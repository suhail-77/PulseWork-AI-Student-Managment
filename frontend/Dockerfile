# Stage 1: Build the React application
# Use Node.js 22 with lightweight Alpine Linux
FROM node:22-alpine AS build

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install all dependencies required to build React
RUN npm ci --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000 --maxsockets=3

# Copy all React source code into the container
COPY . .

# Accept the backend API URL during Docker build
ARG VITE_API_URL

# Accept the Socket.IO server URL during Docker build
ARG VITE_SOCKET_URL

# Set the API URL as an environment variable
ENV VITE_API_URL=$VITE_API_URL

# Set the Socket URL as an environment variable
ENV VITE_SOCKET_URL=$VITE_SOCKET_URL

# Build the React application
# Creates the production files inside the dist folder
RUN npm run build


# Stage 2: Serve the frontend using Nginx

# Use lightweight Nginx image that runs as a non-root user
FROM nginxinc/nginx-unprivileged:alpine AS production

# Copy our custom Nginx configuration file
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the React build files from Stage 1 to Nginx
# Give ownership of the files to the nginx user
COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html

# Document that Nginx listens on port 8080
EXPOSE 8080
