# Base stage
FROM node:20-alpine AS base
RUN apk add --no-cache build-base python3
RUN corepack enable

# Build stage
FROM base AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN corepack prepare pnpm@9 --activate
ENV HUSKY=0
RUN pnpm install --frozen-lockfile --ignore-scripts
COPY . .

ENV NEXT_DISABLE_TURBOPACK=1
RUN pnpm exec next build --webpack

# Production stage
FROM base AS runner
WORKDIR /app
COPY --from=builder /app /app
EXPOSE 8080
CMD ["pnpm", "start"]
