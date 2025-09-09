# Base stage
FROM node:20-alpine AS base
RUN apk add --no-cache build-base python3

# Build stage
FROM base AS builder
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .

# ARG VITE_IDENTITY_API_URL


# ENV VITE_IDENTITY_API_URL=${VITE_IDENTITY_API_URL}

# Clear npm cache and reinstall to fix rollup native binary issues
RUN rm -rf node_modules package-lock.json && npm install
RUN npm run build:prod

# Production stage
FROM base AS runner
WORKDIR /app
COPY --from=builder /app /app
EXPOSE 8080
CMD ["npm", "run", "serve"]
