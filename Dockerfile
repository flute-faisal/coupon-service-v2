# ---------------- To develop as a container
FROM node:20-alpine AS development

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# ---------------- Build Prod Stage
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# ---------------- Build Prod Stage
FROM node:20-alpine AS production

WORKDIR /app

RUN npm install -g pm2

COPY package*.json ./
RUN npm ci --omit=dev

COPY pm2.config.json ./
COPY .sequelizerc.prod ./.sequelizerc

COPY --from=build /app/dist .

