# @file Dockerfile
# @description Image Docker du front-end (build Angular puis serveur SSR).
# @author Adam Foued Balbali
# @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »

# ---------- Étape 1 : build Angular (navigateur + serveur SSR) ----------
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---------- Étape 2 : serveur SSR Node.js ----------
FROM node:24-alpine
ENV NODE_ENV=production PORT=4000
WORKDIR /app
COPY --from=build /app/dist/hanami-sushi-web ./dist/hanami-sushi-web
COPY --from=build /app/node_modules ./node_modules
USER node
EXPOSE 4000
CMD ["node", "dist/hanami-sushi-web/server/server.mjs"]
