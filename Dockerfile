# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

# Installation des dépendances
COPY package*.json ./
RUN npm install

# Copie du code source
COPY . .

# Build de l'application NestJS
RUN npm run build

# Stage 2: Runtime
FROM node:22-alpine

WORKDIR /app

# Copie des fichiers nécessaires depuis le builder
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/convict-config.ts ./
COPY --from=builder /app/src/env ./src/env

# Exposition du port
EXPOSE 5000

# Commande de démarrage (production par défaut)
ENV NODE_ENV=production
CMD ["node", "dist/main.js"]
