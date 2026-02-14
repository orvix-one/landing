# Base stage
FROM node:20-alpine AS base
RUN apk add --no-cache build-base python3
RUN corepack enable

# Build stage
FROM base AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
ENV HUSKY=0
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY . .

ARG NODE_ENV=production
ARG ORVIX_BASE_URL
ENV NODE_ENV=$NODE_ENV
ENV ORVIX_BASE_URL=$ORVIX_BASE_URL

ENV NEXT_DISABLE_TURBOPACK=1
RUN pnpm exec next build --webpack

# Production stage
FROM base AS runner
WORKDIR /app
COPY --from=builder /app /app
EXPOSE 8080
CMD ["pnpm", "start"]
