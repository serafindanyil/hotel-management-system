FROM node:26-alpine AS base
RUN npm install --global pnpm@12.23.0 turbo@2.11.13

FROM base AS pruner
WORKDIR /repo
COPY . .
RUN turbo prune api --docker

FROM base AS builder
WORKDIR /repo
COPY --from=pruner /repo/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=pruner /repo/out/full/ .
RUN turbo run build --filter=api

FROM node:26-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /repo
COPY --from=builder --chown=node:node /repo .
WORKDIR /repo/apps/api
USER node
EXPOSE 4000
CMD ["node", "dist/main.js"]
