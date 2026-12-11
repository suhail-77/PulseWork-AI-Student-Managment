# Stage 1: Install production dependencies
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev --fetch-retries=5 --fetch-retry-mintimeout=20000 --fetch-retry-maxtimeout=120000 --maxsockets=3


# Stage 2: Run the backend
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Copy dependencies from first stage
COPY --from=dependencies /app/node_modules ./node_modules

# Copy backend source code
COPY . .

# Create folders and give permission to Node user
RUN mkdir -p logs uploads && \
    chown -R node:node /app

# Run as non-root user
USER node

EXPOSE 5000

HEALTHCHECK --interval=15s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5000) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["npm", "start"]
