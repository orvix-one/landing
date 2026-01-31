# Base stage
FROM node:20-alpine AS base
RUN apk add --no-cache build-base python3
RUN corepack enable

# Build stage
FROM base AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .

# ARG VITE_IDENTITY_API_URL


# ENV VITE_IDENTITY_API_URL=${VITE_IDENTITY_API_URL}

RUN pnpm run build

# Production stage
FROM base AS runner
WORKDIR /app
COPY --from=builder /app /app
EXPOSE 8080
CMD ["pnpm", "start"]
