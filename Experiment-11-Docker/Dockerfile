# Official Node.js LTS base image
FROM node:22-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package manifests first to leverage Docker layer caching
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source code (excluding .env, node_modules, .git via .dockerignore)
COPY models ./models
COPY server.js ./

# Runtime defaults (override MONGODB_URI and PORT with -e / --env-file at docker run time)
ENV NODE_ENV=production
ENV PORT=3000

# Document the port the server listens on
EXPOSE 3000

# Start the Express REST API
CMD ["npm", "start"]
