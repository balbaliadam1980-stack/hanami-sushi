# @file Dockerfile
# @description Image Docker de l'API.
# @author Adam Foued Balbali
# @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »

# ---------- Étape 1 : compilation ----------
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

# ---------- Étape 2 : exécution ----------
FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3000/api/health || exit 1
CMD ["node", "dist/server.js"]
