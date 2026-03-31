# QUASAR - AI Agent Fleet Observatory
# ScoutOS Live Deployment

FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci

# Copy source
COPY . .

# Build
RUN npm run build

# Production image
FROM node:22-alpine AS runner

WORKDIR /app

# Set environment
ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"
ENV PORT=3000

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built files (without --chown)
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# THEN fix permissions
RUN chown -R 1001:1001 /app && chmod -R 755 /app

# Switch to non-root user
USER 1001

# Expose port
EXPOSE 3000

# Start server
CMD ["node", "server.js"]