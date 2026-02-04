# syntax=docker/dockerfile:1

FROM node:18-alpine AS deps
WORKDIR /app
ENV YARN_IGNORE_ENGINES=1
COPY package.json ./
RUN if [ -f yarn.lock ]; then yarn install --frozen-lockfile; else yarn install; fi

FROM node:18-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN yarn build

FROM node:18-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/config ./config
COPY --from=build /app/ormconfig.ts ./ormconfig.ts
EXPOSE 3000
CMD ["node", "dist/src/main"]
