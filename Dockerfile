# ---------- Build & test stage ----------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Run tests in build stage – image fails if tests fail
RUN npm test

# ---------- Runtime stage ----------
FROM node:20-alpine AS runtime

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Only copy necessary files
COPY --from=builder /app/package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/src ./src
COPY --from=builder /app/routes ./routes

EXPOSE 3000

CMD ["node", "src/index.js"]

