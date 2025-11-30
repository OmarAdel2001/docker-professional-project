# Docker Professional Project

A simple, professional Node.js REST API example with:

- Express.js
- Jest + Supertest for testing
- Multi-stage Dockerfile (build + test + runtime)
- docker-compose for local development

## Endpoints

- `GET /health` – health check endpoint
- `GET /users` – list users
- `POST /users` – create user `{ "name": "Name" }`

## Local Development

```bash
npm install
npm test
npm start

